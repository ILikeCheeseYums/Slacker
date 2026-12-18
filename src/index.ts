//my First use of typescript init?
import { App } from "@slack/bolt"; //wait wasnt semicolumn like optional here??
import { config } from "dotenv";
// import {    VercelReceiver } from "@vercel/slack-bolt";

config();

// const receiver = new VercelReceiver();
(async () => {
  const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    // receiver,deferInitialization:true,
  });

  //Welocome Messaage
  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID!) {
      await say(`<@${event.user}> Hi Twin!`);
    }
  });
  //Exist Message
  app.event("member_left_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID!) {
      await say(`<@${event.user}> Bye Twin!`);
    }
  });

  //Call out The user for removing their reactions
  app.event("reaction_removed", async ({ event, say }) => {
    if (event.item.channel === process.env.CHANNEL_ID!) {
      await say(`<@${event.user}> I Saw that Twin!`);
    }
  });

  //a reference to somthing
  app.message("Say my name", async ({ message, say }) => {
    if (
      message.subtype === undefined ||
      message.subtype === "bot_message" ||
      message.subtype === "file_share" ||
      message.subtype === "thread_broadcast"
    ) {
      await say(`<@${message.user}> !`);
    }
  });

  //adds a emoji when you say minecraft
  app.message("minecraft", async ({ message, say, client }) => {
    if (
      message.subtype === undefined ||
      message.subtype === "bot_message" ||
      message.subtype === "file_share" ||
      message.subtype === "thread_broadcast"
    ) {
      await client.reactions.add({
        channel: message.channel,
        name: "pickaxe",
        timestamp: message.ts,
      });
    }
  });

  // a custom command which reverses the input string
  app.command("/reversed", async ({ command, ack, respond }) => {
    await ack();
    await respond(command.text.split(" ").reverse().join(" "));
  });

  // export default {fetch: receiver.fetch};
  await app.start(process.env.PORT || 3000);
  app.logger.info("Bolt app is running!");
  
})();
