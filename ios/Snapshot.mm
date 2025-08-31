#import "Snapshot.h"
#import "SnapshotView.h"
#import <React/RCTUIManager.h>
#import <UIKit/UIKit.h>

@implementation Snapshot
RCT_EXPORT_MODULE()

@synthesize bridge = _bridge;

- (void)snapshot:(double)source
          target:(double)target {
  
  NSLog(@"%s snapshot source:%f, target:%f", __PRETTY_FUNCTION__, source, target);
  NSNumber *targetViewTag = [[NSNumber alloc] initWithDouble:target];

  [self.bridge.uiManager addUIBlock:^(RCTUIManager *uiManager, NSDictionary<NSNumber *,UIView *> *viewRegistry) {
    UIView *targetView = [uiManager viewForReactTag:targetViewTag];
    if (targetView == NULL) {
      NSLog(@"%s faild to locate target view!", __PRETTY_FUNCTION__);
      return;
    }
    
    if (![targetView isKindOfClass:[SnapshotView class]]) {
      NSLog(@"%s target view is invalid!", __PRETTY_FUNCTION__);
      return;
    }
    
    [(SnapshotView *)targetView snapshot:source];
  }];
}

- (void)snapshotScreen:(double)target {
  NSLog(@"%s snapshot screen target:%f", __PRETTY_FUNCTION__, target);
  NSNumber *targetViewTag = [[NSNumber alloc] initWithDouble:target];

//  UIView * rootView = [UIApplication.sharedApplication.windows.firstObject.rootViewController view];
  
  [self.bridge.uiManager addUIBlock:^(RCTUIManager *uiManager, NSDictionary<NSNumber *,UIView *> *viewRegistry) {
    UIView *targetView = [uiManager viewForReactTag:targetViewTag];
    if (targetView == NULL) {
      NSLog(@"%s faild to locate target view!", __PRETTY_FUNCTION__);
      return;
    }
    
    if (![targetView isKindOfClass:[SnapshotView class]]) {
      NSLog(@"%s target view is invalid!", __PRETTY_FUNCTION__);
      return;
    }
    
    [(SnapshotView *)targetView snapshotScreen];
  }];
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params {
    return std::make_shared<facebook::react::NativeSnapshotSpecJSI>(params);
}

@end
