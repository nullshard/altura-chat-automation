import { logger } from '../lib/logger';

console.log('--- Starting Logger Verification ---');
logger.info('This is an info log message from verification script');
logger.warn('This is a warning log message from verification script');
logger.error('This is an error log message from verification script');
console.log('--- Finished Logger Verification ---');
