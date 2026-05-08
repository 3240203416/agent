import { ToolRegistry } from '../framework.js'
import { delegateToAgentTool } from './delegate.js'
import { fileReadTool } from './file-read.js'
import { fileWriteTool } from './file-write.js'
import { fileEditTool } from './file-edit.js'

export const BUILT_IN_TOOLS = [
  fileReadTool,
  fileWriteTool,
  fileEditTool,
]

export const ALL_BUILT_IN_TOOLS_WITH_DELEGATE = [
  ...BUILT_IN_TOOLS,
  delegateToAgentTool,
]

export interface RegisterBuiltInToolsOptions {
  includeDelegateTool?: boolean
}

export function registerBuiltInTools(
  registry: ToolRegistry,
  options?: RegisterBuiltInToolsOptions,
): void {
  for (const tool of BUILT_IN_TOOLS) {
    registry.register(tool)
  }
  if (options?.includeDelegateTool) {
    registry.register(delegateToAgentTool)
  }
}

export { delegateToAgentTool } from './delegate.js'
export { fileReadTool } from './file-read.js'
export { fileWriteTool } from './file-write.js'
export { fileEditTool } from './file-edit.js'
