
export type LOG_TYPE = "LOG" | "WARN" | "ERROR" | "INFO";
export const LOGS_STORAGE_KEY = "LOGS";
export const LOG = "LOG";
export const WARN = "WARN";
export const ERROR = "ERROR";
export const INFO = "INFO";

export type Log = {
  createdAt: Date,
  type: LOG_TYPE,
  tag: string,
  message: string,
  extraData?: any
  
}
export type LoggerFunction = (message: any, analyticAction?: string, extraData?: any) => void;

export type Logger = {
  log: LoggerFunction,
  warn: LoggerFunction,
  error: LoggerFunction,
  info: LoggerFunction
}
