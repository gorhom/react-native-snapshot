#import "SnapshotResult.h"

@implementation SnapshotResult
  
- (nonnull instancetype)initWithImage:(UIImage *)image
                                width:(float)width
                               height:(float)height {
  if (self = [super init]) {
    _image = image;
    _width = width;
    _height = height;
  }
  return self;
}

@end
