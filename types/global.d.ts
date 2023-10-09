import consoleLogger from '../src/utils/logger';

declare global {
  var logger = consoleLogger;
  var throwError: (msg?: string) => void;
}