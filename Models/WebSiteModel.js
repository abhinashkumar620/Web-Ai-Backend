import mongoose from 'mongoose'


const messageSchema = new mongoose.Schema({
    role: {
        type: String,
        enum: ['ai', 'user'],
        required: true
    },
    content: {
        type: String,
        required: true,
    }


}, { timestamps: true })


const websiteSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true

    },
    title: {
        type: String,
        default: 'Untitled Website'

    },
    latestCode: {
        type: String,
        required: true
    },
    conversation: [
        messageSchema

    ],

    slug: {
        type: String,
        unique: true,
        sparse: true
        // required: true
    }



}, { timestamps: true })



export const Website = mongoose.model('Website', websiteSchema)


// import mongoose from "mongoose"

// const messageSchema = new mongoose.Schema(
//   {
//     role: {
//       type: String,
//       enum: ["ai", "user"],
//       required: true,
//       lowercase: true
//     },
//     content: {
//       type: String,
//       required: true,
//       trim: true
//     }
//   },
//   { timestamps: true }
// )

// const websiteSchema = new mongoose.Schema(
//   {
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },

//     title: {
//       type: String,
//       default: "Untitled Website",
//       trim: true
//     },

//     latestCode: {
//       type: String,
//       default: ""
//     },

//     conversation: {
//       type: [messageSchema],
//       default: []
//     },

//     deployed: {
//       type: Boolean,
//       default: false
//     },

//     deployUrl: {
//       type: String,
//       trim: true
//     },

//     slug: {
//       type: String,
//       unique: true,
//       required: true
//     }
//   },
//   { timestamps: true }
// )

// websiteSchema.index({ user: 1 })

// export const Website = mongoose.model("Website", websiteSchema)