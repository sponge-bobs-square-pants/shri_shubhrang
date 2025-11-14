const mongoose = require('mongoose');

const HomePage = new mongoose.Schema(
  {
    Page1: {
      MainImage: {
        type: String,
        required: true,
        default: 'http://localhost:5173/public/homepage/image2.jpeg',
      },
      hotspots: {
        type: [
          {
            id: {
              type: Number,
              required: true,
            },
            x: {
              type: String,
              required: true,
            },
            y: {
              type: String,
              required: true,
            },
            title: {
              type: String,
              required: true,
            },
            description: {
              type: String,
              required: true,
            },
          },
        ],
        default: [
          {
            id: 1,
            x: '65%',
            y: '49%',
            title: 'Quality Craftsmanship',
            description: 'Expertly crafted with attention to detail',
          },
          {
            id: 2,
            x: '46%',
            y: '45%',
            title: 'Quality Craftsmanship',
            description: 'Expertly crafted with attention to detail',
          },
        ],
      },
    },
    Page2: {
      leftImage: {
        type: String,
        default: 'http://localhost:5173/public/homepage/image1.jpeg',
      },
      mainHeading: {
        type: String,
        default: 'COMPREHENSIVE REDESIGN OF AN ONLINE STORE FOR PREMIUM',
      },
      grayText: {
        type: String,
        default: '[ABOUT PROJECT]',
      },
      subHeading: {
        type: String,
        default: 'UNDERWEAR AND HOMEWEAR FOR MEN AND WOMEN',
      },
      paragraphs: [
        {
          type: String,
        },
      ],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('HOME', HomePage);
