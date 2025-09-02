#import "SnapshotHelper.h"


@implementation SnapshotHelper
  
#pragma MARK - public methods
  
+ (SnapshotResult *)snapshotView:(UIView *)view {
  UIGraphicsImageRenderer *renderer = [[UIGraphicsImageRenderer alloc] initWithSize:view.bounds.size];
  UIImage *image = [renderer imageWithActions:^(UIGraphicsImageRendererContext * _Nonnull rendererContext) {
    [view drawViewHierarchyInRect:view.bounds afterScreenUpdates:true];
  }];
  
  return [[SnapshotResult alloc] initWithImage:image
                                         width:view.bounds.size.width
                                        height:view.bounds.size.height];
}

@end
