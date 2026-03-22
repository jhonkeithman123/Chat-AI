import { MessageSchema } from "../../common/contracts/message";

test("message schema validation", () => {
  const obj = {
    id: "00000000-0000-0000-0000-000000000000",
    conversation_id: "00000000-0000-0000-0000-000000000000",
    role: "user",
    content: "hello",
  };
  const parsed = MessageSchema.parse(obj);
  expect(parsed.content).toBe("hello");
});
