# Media Integration Guide for Villa del Sol

## How to Add Your Own Images and Videos

### 1. **Image Gallery Component**
The `ImageGallery` component supports:
- Multiple image formats (JPG, PNG, WebP)
- Thumbnail navigation
- Fullscreen viewing
- Smooth transitions
- Responsive design

### 2. **Video Player Component**
The `VideoPlayer` component supports:
- MP4, WebM, and other HTML5 video formats
- Custom controls (play, pause, volume, fullscreen)
- Poster images for video thumbnails
- Responsive design

### 3. **Media Section Component**
The `MediaSection` component offers three layouts:
- **Grid**: Perfect for showcasing multiple images/videos
- **Carousel**: Great for featured content
- **Mixed**: Combines videos and images in one section

## How to Replace Sample Media

### Option 1: Direct File Replacement
1. Add your images to the `public/images/` folder
2. Update the `sampleMedia` array in `/src/app/page.tsx`
3. Replace the Unsplash URLs with your local image paths

### Option 2: Use Your Own URLs
1. Upload images to a CDN or image hosting service
2. Update the `src` properties in the `sampleMedia` array
3. Add your video URLs to the `videos` array

## Example Media Configuration

```typescript
const yourMedia = [
  {
    type: 'image' as const,
    src: '/images/your-beach-photo.jpg',
    title: 'Your Beach Title',
    description: 'Your description here'
  },
  {
    type: 'video' as const,
    src: '/videos/your-video.mp4',
    thumbnail: '/images/video-thumbnail.jpg',
    title: 'Your Video Title',
    description: 'Your video description'
  }
]
```

## Adding Media to Other Pages

### Gastronomic Page
```typescript
import MediaSection from '@/components/sections/MediaSection'

// Add to your page component
<MediaSection
  title="Culinary Experiences"
  media={gastronomicMedia}
  layout="mixed"
/>
```

### Adventures Page
```typescript
<MediaSection
  title="Adventure Gallery"
  media={adventureMedia}
  layout="grid"
/>
```

### Wellness Page
```typescript
<MediaSection
  title="Wellness & Relaxation"
  media={wellnessMedia}
  layout="carousel"
/>
```

## Recommended Image Sizes

- **Hero Images**: 1920x1080px (16:9 ratio)
- **Gallery Images**: 1200x800px (3:2 ratio)
- **Thumbnails**: 300x200px (3:2 ratio)
- **Video Thumbnails**: 1280x720px (16:9 ratio)

## Video Recommendations

- **Format**: MP4 (H.264 codec)
- **Resolution**: 1920x1080px minimum
- **Duration**: 30-60 seconds for web
- **File Size**: Under 50MB for web optimization

## Performance Tips

1. **Optimize Images**: Use tools like TinyPNG or ImageOptim
2. **Lazy Loading**: Images load as users scroll
3. **Responsive Images**: Different sizes for different devices
4. **Video Optimization**: Compress videos for web delivery

## File Structure
```
public/
├── images/
│   ├── gallery/
│   ├── hero/
│   └── thumbnails/
└── videos/
    ├── featured/
    └── gallery/
```

## Next Steps

1. **Replace Sample Images**: Update the `sampleMedia` array with your actual images
2. **Add Videos**: Include your promotional or experience videos
3. **Customize Layouts**: Choose the best layout for each page
4. **Optimize Performance**: Compress and optimize all media files
5. **Test Responsiveness**: Ensure media looks great on all devices

Your Villa del Sol website now has a complete media system ready for your beautiful images and videos! 🏖️📸🎥

