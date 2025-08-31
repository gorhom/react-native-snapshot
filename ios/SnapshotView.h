#import <React/RCTViewComponentView.h>
#import <UIKit/UIKit.h>

#ifndef SnapshotViewNativeComponent_h
#define SnapshotViewNativeComponent_h

NS_ASSUME_NONNULL_BEGIN

@interface SnapshotView : RCTViewComponentView

- (void)snapshot:(NSInteger)sourceNode;
- (void)snapshotScreen;

@end

NS_ASSUME_NONNULL_END

#endif /* SnapshotViewNativeComponent_h */
