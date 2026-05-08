import { OpenMultiAgent } from '../../src/index.js';

async function main() {
  const orchestrator = new OpenMultiAgent({
    defaultProvider: 'openai',
    defaultModel: 'gpt-4o',
    maxConcurrency: 3
  });

  const team = orchestrator.createTeam('mimo-team', {
    name: 'mimo-team',
    agents: [
      { name: 'planner', systemPrompt: '你是一个计划者，负责制定智能方案。' },
      { name: 'executor', systemPrompt: '你是一个执行者，负责处理具体事务。' }
    ],
    sharedMemory: true
  });

  console.log('开始执行任务...');
  const result = await orchestrator.runTeam(team, '制定一个关于小米IoT设备联动的智能场景并输出方案');
  
  console.log('执行结果:');
  console.log(result.agentResults.get('coordinator')?.output);
}

main().catch(console.error);
