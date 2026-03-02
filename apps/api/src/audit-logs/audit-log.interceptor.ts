import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { AuditLogsService } from './audit-logs.service';
import { ActionType, ResourceType } from '@repo/drizzle';

@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    const method = request.method;

    // Only log mutations
    if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
      return next.handle();
    }

    const user = request.user;
    if (!user || !user.organizationId) {
      return next.handle();
    }

    return next.handle().pipe(
      tap(() => {
        // Log after successful execution
        this.logAudit(request, user);
      }),
      catchError((error) => {
        // Log even on error
        this.logAudit(request, user, error);
        throw error;
      })
    );
  }

  private async logAudit(request: any, user: any, error?: any) {
    try {
      const action = this.mapMethodToAction(request.method);
      const { resourceType, resourceId } = this.extractResourceInfo(request);

      await this.auditLogsService.create({
        organizationId: user.organizationId || user.activeOrganizationId,
        userId: user.id,
        action,
        resourceType,
        resourceId,
        metadata: this.sanitizeMetadata(request.body),
        ipAddress: request.ip,
        userAgent: request.headers['user-agent'],
      });
    } catch (err) {
      // Silently fail - don't break the request if audit logging fails
      console.error('Audit logging failed:', err);
    }
  }

  private mapMethodToAction(method: string): ActionType {
    const map: Record<string, ActionType> = {
      POST: ActionType.CREATE,
      PUT: ActionType.UPDATE,
      PATCH: ActionType.UPDATE,
      DELETE: ActionType.DELETE,
    };
    return map[method] || ActionType.CREATE;
  }

  private extractResourceInfo(request: any): { resourceType: ResourceType; resourceId?: string } {
    const path = request.route?.path || request.url;

    // Extract resource type from path
    if (path.includes('/agents')) {
      const resourceId = request.params?.agentType || request.params?.id;
      return { resourceType: ResourceType.AGENT, resourceId };
    }
    if (path.includes('/datasources')) {
      const resourceId = request.params?.id;
      return { resourceType: ResourceType.DATASOURCE, resourceId };
    }
    if (path.includes('/channels')) {
      const resourceId = request.params?.id;
      return { resourceType: ResourceType.CHANNEL, resourceId };
    }
    if (path.includes('/executions')) {
      const resourceId = request.params?.id;
      return { resourceType: ResourceType.EXECUTION, resourceId };
    }

    return { resourceType: ResourceType.ORGANIZATION };
  }

  private sanitizeMetadata(body: any): Record<string, unknown> {
    if (!body) return {};

    // Remove sensitive fields
    const sanitized = { ...body };
    const sensitiveFields = ['password', 'token', 'apiKey', 'secret', 'encryptedConfig'];

    sensitiveFields.forEach((field) => {
      if (sanitized[field]) {
        sanitized[field] = '[REDACTED]';
      }
    });

    return sanitized;
  }
}
