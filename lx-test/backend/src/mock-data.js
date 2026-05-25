export const reports = [
  {
    id: "doc-001",
    name: "3号机组故障分析报告",
    status: "completed",
    uploadedAt: "2026-05-20 14:15"
  }
];

export const structure = {
  hierarchy: {
    id: "root",
    name: "联合循环电站",
    type: "System",
    children: [
      {
        id: "sys-cooling",
        name: "冷却系统",
        type: "System",
        children: [
          {
            id: "equ-pump",
            name: "循环水泵",
            type: "Equipment",
            children: [
              { id: "comp-bearing", name: "轴承", type: "Component", children: [] }
            ]
          }
        ]
      }
    ]
  },
  parameters: [
    { id: 1, equipmentId: "equ-pump", equipmentName: "循环水泵", paramName: "流量", value: 1200, unit: "m³/h", source: "表P-101" }
  ],
  relations: [
    { id: 1, type: "impact", source: "bearing-wear", sourceName: "轴承磨损", sourceType: "Condition", target: "rotor-imbalance", targetName: "转子失衡", targetType: "Condition", label: "导致" }
  ]
};
