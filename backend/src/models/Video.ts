import mongoose, { Schema, Document } from 'mongoose';

export interface IVideo extends Document {
  courseId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  youtubeVideoId: string;
  duration: number; // in seconds
  order: number;
  thumbnail: string;
  createdAt: Date;
  updatedAt: Date;
}

const VideoSchema: Schema = new Schema({
  courseId: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  youtubeVideoId: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: 0
  },
  order: {
    type: Number,
    required: true
  },
  thumbnail: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Index for efficient querying
VideoSchema.index({ courseId: 1, order: 1 });

export default mongoose.model<IVideo>('Video', VideoSchema);

