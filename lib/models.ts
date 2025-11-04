
import mongoose, { Schema, Model } from "mongoose";
import type { Document } from "mongoose";

const getModel = <T extends Document>(name: string, schema: Schema): Model<T> => {
  return (mongoose.models[name] as Model<T>) || mongoose.model<T>(name, schema);
};

/**
 * User
 */
const UserSchema = new Schema(
  {
    clerkId: { type: String, unique: true, index: true },
    email: { type: String, unique: true, index: true },
    name: String,
    avatar: String,
    generationCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);
export const UserModel = getModel("User", UserSchema);

/**
 * Generation
 */
const GenerationSchema = new Schema(
  {
    userId: { type: String, index: true },
    treeStructure: String,
    config: Schema.Types.Mixed,
    imageUrl: String,
    exportFormats: { type: [String], default: [] },
    projectType: String,
    detectedLanguages: { type: [String], default: [] },
  },
  { timestamps: true }
);
export const GenerationModel = getModel("Generation", GenerationSchema);

/**
 * Collaboration
 */
const CollaborationSchema = new Schema(
  {
    generationId: { type: Schema.Types.ObjectId, ref: "Generation" },
    userId: { type: String, index: true },
    role: { type: String, default: "viewer" },
    joinedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);
export const CollaborationModel = getModel("Collaboration", CollaborationSchema);

/**
 * CustomTheme
 */
const CustomThemeSchema = new Schema(
  {
    userId: { type: String, index: true },
    name: String,
    primaryColor: String,
    accentColor: String,
    backgroundColor: String,
    fontSize: Number,
    fontFamily: String,
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);
export const CustomThemeModel = getModel("CustomTheme", CustomThemeSchema);

/**
 * TreeVersion
 */
const TreeVersionSchema = new Schema(
  {
    generationId: { type: Schema.Types.ObjectId, ref: "Generation", index: true },
    userId: String,
    versionNumber: Number,
    treeStructure: String,
    changeDescription: String,
  },
  { timestamps: true }
);
export const TreeVersionModel = getModel("TreeVersion", TreeVersionSchema);

/**
 * TreeComparison
 */
const TreeComparisonSchema = new Schema(
  {
    generationId: { type: Schema.Types.ObjectId, ref: "Generation", index: true },
    versionA: String,
    versionB: String,
    diffResult: Schema.Types.Mixed,
  },
  { timestamps: true }
);
export const TreeComparisonModel = getModel("TreeComparison", TreeComparisonSchema);

/**
 * AnalyticsEvent
 */
const AnalyticsEventSchema = new Schema(
  {
    eventType: { type: String, index: true },
    userId: String,
    metadata: Schema.Types.Mixed,
  },
  { timestamps: true }
);
export const AnalyticsEventModel = getModel("AnalyticsEvent", AnalyticsEventSchema);

/**
 * History (replaces vercel Postgres history table)
 */
const HistorySchema = new Schema(
  {
    tree: Schema.Types.Mixed,
    config: Schema.Types.Mixed,
    timestamp: { type: Number, default: () => Date.now() },
    bookmarked: { type: Boolean, default: false },
  },
  { timestamps: true }
);
export const HistoryModel = getModel("History", HistorySchema);
