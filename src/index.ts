import Anthropic from "@anthropic-ai/sdk";
import * as dotenv from "dotenv";
import * as readline from "readline";

dotenv.config();

const client = new Anthropic();

function createReadlineInterface(): readline.Interface {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

function askQuestion(rl: readline.Interface, question: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

async function collectBulletPoints(rl: readline.Interface): Promise<string[]> {
  console.log("\n📋 Enter your bullet points (one per line).");
  console.log('   Type "done" when finished.\n');

  const bullets: string[] = [];
  let lineNumber = 1;

  while (true) {
    const input = await askQuestion(rl, `  ${lineNumber}. `);
    if (input.toLowerCase() === "done") break;
    if (input) {
      bullets.push(input);
      lineNumber++;
    }
  }

  return bullets;
}

async function generateStandup(bullets: string[]): Promise<string> {
  const prompt = `You are a helpful assistant that formats standup updates for software engineers.

Given these bullet points about what someone has been working on, generate a clean, professional standup update with exactly three sections:

**Yesterday** - What was completed or worked on
**Today** - What is planned for today
**Blockers** - Any blockers or issues (if none are apparent from the bullets, say "No blockers")

Infer which bullets belong to which section based on context (past tense = yesterday, future/planned = today, issues/waiting = blockers). If ambiguous, make a reasonable assumption.

Keep it concise and professional. Use bullet points within each section.

Here are the bullet points:
${bullets.map((b) => `- ${b}`).join("\n")}`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text response from Claude");
  }
  return textBlock.text;
}

async function main(): Promise<void> {
  console.log("=================================");
  console.log("   🤖 AI Standup Bot");
  console.log("=================================");

  const rl = createReadlineInterface();

  try {
    const bullets = await collectBulletPoints(rl);

    if (bullets.length === 0) {
      console.log("\nNo bullet points entered. Exiting.");
      return;
    }

    console.log("\n⏳ Generating standup update...\n");

    const standup = await generateStandup(bullets);

    console.log("─────────────────────────────────");
    console.log(standup);
    console.log("─────────────────────────────────\n");
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      console.error("\n❌ Invalid API key. Check your ANTHROPIC_API_KEY in .env");
    } else if (error instanceof Anthropic.RateLimitError) {
      console.error("\n❌ Rate limited. Please wait and try again.");
    } else if (error instanceof Anthropic.APIError) {
      console.error(`\n❌ API error (${error.status}): ${error.message}`);
    } else {
      console.error("\n❌ Error:", error);
    }
    process.exit(1);
  } finally {
    rl.close();
  }
}

main();
