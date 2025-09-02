#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN

@interface SnapshotResult : NSObject

@property(nonatomic) float width;
@property(nonatomic) float height;
@property(nonnull, nonatomic) UIImage * image;

- (instancetype)initWithImage:(UIImage *)image
                        width:(float)width
                       height:(float)height;

@end

NS_ASSUME_NONNULL_END
