#import "SnapshotView.h"
#import "SnapshotHelper.h"

#import <React/RCTConversions.h>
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

- (void)prepareForRecycle {
  [_view setBackgroundColor:nil];
  [super prepareForRecycle];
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
      [strongSelf emitErrorEventWithMessage:[NSString stringWithFormat:@"failed to locate source node (%d)!", (int)sourceNode]];
      return;
    }
    
    SnapshotResult *result = [SnapshotHelper snapshotView:sourceView];
    [strongSelf->_view setBackgroundColor:[UIColor colorWithPatternImage:result.image]];
    
    [strongSelf emitSnapshotEventWithWidth:result.width height:result.height];
  }];
}

- (void)snapshotScreen {
  auto __weak weakSelf = self;
  [[RCTBridge currentBridge].uiManager addUIBlock:^(RCTUIManager *uiManager,
                                                    NSDictionary<NSNumber *,UIView *> *viewRegistry) {
    auto __strong strongSelf = weakSelf;
    if (!strongSelf) {
      return;
    }
    
    UIView * sourceView = [UIScreen.mainScreen snapshotViewAfterScreenUpdates:NO];
    SnapshotResult *result = [SnapshotHelper snapshotView:sourceView];
    [strongSelf->_view setBackgroundColor:[UIColor colorWithPatternImage:result.image]];
    
    [strongSelf emitSnapshotEventWithWidth:result.width height:result.height];
  }];
}


#pragma MARK - private

- (const SnapshotViewEventEmitter &)eventEmitter {
  return static_cast<const SnapshotViewEventEmitter &>(*_eventEmitter);
}


- (void)emitSnapshotEventWithWidth:(float)width height:(float)height {
  [self eventEmitter].onSnapshot({
    .width = width,
    .height = height
  });
}
- (void)emitErrorEventWithMessage:(NSString *)message {
  [self eventEmitter].onError({
    .message = RCTStringFromNSString(message)
  });
}

@end
