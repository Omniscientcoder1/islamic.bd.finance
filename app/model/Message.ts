// import mongoose, { Model, Schema, Document } from 'mongoose';

// export interface IMessage extends Document {
//   fullName: string;
//   email: string;
//   cell?: string;
//   subject: string;
//   message: string;
//   createdAt?: Date;
//   updatedAt?: Date;
// }

// const MessageSchema = new Schema<IMessage>(
//   {
//     fullName: { type: String, required: true },
//     email: { type: String, required: true },
//     cell: { type: String },
//     subject: { type: String, required: true },
//     message: { type: String, required: true },
//   },
//   { timestamps: true }
// );

// const Message: Model<IMessage> = mongoose.models.Message || mongoose.model<IMessage>('Message', MessageSchema);
// export default Message;

import mongoose, { Model, Document } from 'mongoose';

interface IMessage extends Document {
  fullName: string;
  email: string;
  cell?: string;
  subject: string;
  message: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const MessageSchema = new mongoose.Schema<IMessage>(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    cell: { type: String },
    subject: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

const Message: Model<IMessage> = mongoose.models.Message || mongoose.model<IMessage>('Message', MessageSchema);
export default Message;
