import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  username: string;
  email: string;
  currentStreak: number;
  longestStreak: number;
  lastWatchedDate: Date | null;
  totalVideosWatched: number;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  currentStreak: {
    type: Number,
    default: 0
  },
  longestStreak: {
    type: Number,
    default: 0
  },
  lastWatchedDate: {
    type: Date,
    default: null
  },
  totalVideosWatched: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

export default mongoose.model<IUser>('User', UserSchema);

