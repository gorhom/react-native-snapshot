#import "SnapshotView.h"

#import <React/RCTBridge+Private.h>
#import <React/RCTBridge.h>
#import <React/RCTUIManager.h>

#import <react/renderer/components/SnapshotSpec/ComponentDescriptors.h>
#import <react/renderer/components/SnapshotSpec/EventEmitters.h>
#import <react/renderer/components/SnapshotSpec/Props.h>
#import <react/renderer/components/SnapshotSpec/RCTComponentViewHelpers.h>

#import "RCTFabricComponentsPlugins.h"

using namespace facebook::react;

@interface SnapshotView () <RCTSnapshotViewViewProtocol>

@end

@implementation SnapshotView {
  UIView * _view;
}

Class<RCTComponentViewProtocol> SnapshotViewCls(void) {
    return SnapshotView.class;
}

+ (ComponentDescriptorProvider)componentDescriptorProvider {
    return concreteComponentDescriptorProvider<SnapshotViewComponentDescriptor>();
}


#pragma MARK - Init
- (instancetype)initWithFrame:(CGRect)frame {
  if (self = [super initWithFrame:frame]) {
    static const auto defaultProps = std::make_shared<const SnapshotViewProps>();
    _props = defaultProps;
    _view = [[UIView alloc] init];
    self.contentView = _view;
  }
  return self;
}


#pragma MARK - RCTComponentViewProtocol
- (void)updateProps:(Props::Shared const &)props
           oldProps:(Props::Shared const &)oldProps {
//    const auto &oldViewProps = *std::static_pointer_cast<SnapshotViewProps const>(_props);
//    const auto &newViewProps = *std::static_pointer_cast<SnapshotViewProps const>(props);
    [super updateProps:props oldProps:oldProps];
}

#pragma MARK - RCTSnapshotViewViewProtocol
- (void)handleCommand:(const NSString *)commandName
                 args:(const NSArray *)args {
  RCTSnapshotViewHandleCommand(self, commandName, args);
}

#pragma MARK - public methods

- (void)snapshot:(NSInteger)sourceNode {
  auto __weak weakSelf = self;
  [[RCTBridge currentBridge].uiManager addUIBlock:^(RCTUIManager *uiManager, NSDictionary<NSNumber *,UIView *> *viewRegistry) {
    auto __strong strongSelf = weakSelf;
    if (!strongSelf) {
       return;
    }
    
    UIView *sourceView = [uiManager viewForReactTag:[NSNumber numberWithInteger:sourceNode]];
    if (sourceView == NULL) {
      NSLog(@"%s faild to locate source view!", __PRETTY_FUNCTION__);
      return;
    }
    
    UIGraphicsImageRenderer *renderer = [[UIGraphicsImageRenderer alloc] initWithSize:sourceView.bounds.size];
    UIImage *snapshotImage = [renderer imageWithActions:^(UIGraphicsImageRendererContext * _Nonnull rendererContext) {
      [sourceView drawViewHierarchyInRect:sourceView.bounds afterScreenUpdates:true];
    }];

    [strongSelf->_view setBackgroundColor:[UIColor colorWithPatternImage:snapshotImage]];
  }];
}

- (void)snapshotScreen {
  UIView * sourceView = [UIScreen.mainScreen snapshotViewAfterScreenUpdates:NO];
  UIGraphicsImageRenderer *renderer = [[UIGraphicsImageRenderer alloc] initWithSize:sourceView.bounds.size];
  UIImage *snapshotImage = [renderer imageWithActions:^(UIGraphicsImageRendererContext * _Nonnull rendererContext) {
    [sourceView drawViewHierarchyInRect:sourceView.bounds afterScreenUpdates:true];
  }];

  [_view setBackgroundColor:[UIColor colorWithPatternImage:snapshotImage]];
}

@end
