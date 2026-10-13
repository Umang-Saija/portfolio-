import { Kit } from './TestKit';
import { AGENT_CASES, agentCSV } from '../agent-kit';

export default function AgentKit() {
  return <Kit title="The AI agent test kit" cases={AGENT_CASES} toCSV={agentCSV} storageKey="blog:agent:kit" file="ai-agent-test-kit.csv" counter="run on my agent" given="Send" />;
}
