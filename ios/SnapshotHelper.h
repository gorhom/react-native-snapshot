#import <UIKit/UIKit.h>

#import <React/RCTBridge+Private.h>
#import <React/RCTBridge.h>
#import <React/RCTUIManager.h>

#import "SnapshotResult.h"

NS_ASSUME_NONNULL_BEGIN

@interface SnapshotHelper : NSObject

+ (SnapshotResult *)snapshotView:(UIView *)view;

@end

NS_ASSUME_NONNULL_END
