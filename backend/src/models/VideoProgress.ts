import mongoose, { Schema, Document } from 'mongoose';

export interface IVideoProgress extends Document {
  userId: mongoose.Types.ObjectId;
  videoId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  completed: boolean;
  completedAt: Date | null;
  notes: string;
  watchTime: number; // in seconds
  lastWatchedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const VideoProgressSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  videoId: {
    type: Schema.Types.ObjectId,
    ref: 'Video',
    required: true,
    index: true
  },
  courseId: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
    index: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  completedAt: {
    type: Date,
    default: null
  },
  notes: {
    type: String,
    default: ''
  },
  watchTime: {
    type: Number,
    default: 0
  },
  lastWatchedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Compound index for efficient querying
VideoProgressSchema.index({ userId: 1, videoId: 1 }, { unique: true });
VideoProgressSchema.index({ userId: 1, courseId: 1 });

export default mongoose.model<IVideoProgress>('VideoProgress', VideoProgressSchema);

