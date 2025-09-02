const screens: Array<object> = [
  {
    title: 'Basic',
    collapsible: false,
    data: [
      {
        name: 'Snapshot by Id',
        slug: 'snapshot-id',
        title: 'Snapshot by Id',
        getScreen: () => require('./SnapshotByIdExample').default,
      },
      {
        name: 'Snapshot by Node',
        slug: 'snapshot-node',
        title: 'Snapshot by Node',
        getScreen: () => require('./SnapshotByNodeExample').default,
      },
      {
        name: 'Snapshot by Ref',
        slug: 'snapshot-ref',
        title: 'Snapshot by Ref',
        getScreen: () => require('./SnapshotByRefExample').default,
      },
      {
        name: 'Snapshot Screen',
        slug: 'snapshot-screen',
        title: 'Snapshot Screen',
        getScreen: () => require('./SnapshotScreenExample').default,
      },
    ],
  },
]

export { screens }
