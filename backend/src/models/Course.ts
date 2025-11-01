import mongoose, { Schema, Document } from 'mongoose';

export interface ICourse extends Document {
  title: string;
  description: string;
  thumbnail: string;
  youtubePlaylistId?: string;
  category: string;
  totalVideos: number;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  thumbnail: {
    type: String,
    default: ''
  },
  youtubePlaylistId: {
    type: String,
    default: ''
  },
  category: {
    type: String,
    default: 'General'
  },
  totalVideos: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

export default mongoose.model<ICourse>('Course', CourseSchema);

