const memory = require('../lib/helper').memory;
const aiClient = require('../lib/ai');

exports.ask = async (question, context) => {
  const chatId = context.chatId;

  memory.addMessage(chatId, {
    role: 'user',
    content: question
  });

  const history = memory.getConversation(chatId);
  const answer = await aiClient.sendMessage({
    messages: history,
    user: context.sender
  });

  memory.addMessage(chatId, {
    role: 'assistant',
    content: answer
  });

  return answer;
};
