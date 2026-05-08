import type { TokenUsage } from '../types.js'

export const ZERO_USAGE: TokenUsage = { input_tokens: 0, output_tokens: 0 }
export const DEFAULT_MAX_CONCURRENCY = 5
export const DEFAULT_MAX_DELEGATION_DEPTH = 3
export const DEFAULT_MODEL = 'claude-opus-4-6'

export const COMPLEXITY_PATTERNS: RegExp[] = [
  /\bfirst\b.{3,60}\bthen\b/i,
  /\bstep\s*\d/i,
  /\bphase\s*\d/i,
  /\bstage\s*\d/i,
  /^\s*\d+[\.\)]/m,
  /\bcollaborat(?:e|ing)\b\s+(?:with|on|to)\b/i,
  /\bcoordinat(?:e|ing)\b\s+(?:with|on|across|between|the\s+(?:team|agents?|workers?|effort|work))\b/i,
  /\breview\s+each\s+other/i,
  /\bwork\s+together\b/i,
  /\bin\s+parallel\b/i,
  /\bconcurrently\b/i,
  /\bat\s+the\s+same\s+time\b/i,
  /\b(?:build|create|implement|design|write|develop)\b.{5,80}\b(?:and|then)\b.{5,80}\b(?:build|create|implement|design|write|develop|test|review|deploy)\b/i,
]

export const SIMPLE_GOAL_MAX_LENGTH = 200
export const MAX_RETRY_DELAY_MS = 30_000
