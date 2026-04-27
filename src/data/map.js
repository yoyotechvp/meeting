export const mapData = {
  venue: "国际会议中心",
  address: "北京市朝阳区建国路88号",
  floors: [
    {
      level: "1F",
      areas: [
        {
          id: "main-hall",
          name: "主会场",
          description: "大型会议厅，可容纳500人",
          position: { x: 50, y: 50 },
          size: { width: 30, height: 20 }
        },
        {
          id: "hall-a",
          name: "分会场A",
          description: "中型会议厅，可容纳200人",
          position: { x: 20, y: 70 },
          size: { width: 20, height: 15 }
        },
        {
          id: "hall-b",
          name: "分会场B",
          description: "中型会议厅，可容纳200人",
          position: { x: 80, y: 70 },
          size: { width: 20, height: 15 }
        },
        {
          id: "rest-area",
          name: "休息区",
          description: "茶歇和交流区",
          position: { x: 50, y: 80 },
          size: { width: 30, height: 10 }
        },
        {
          id: "restaurant",
          name: "餐厅",
          description: "自助餐厅",
          position: { x: 50, y: 20 },
          size: { width: 30, height: 15 }
        }
      ]
    },
    {
      level: "2F",
      areas: [
        {
          id: "exhibition",
          name: "展览区",
          description: "科技产品展示区",
          position: { x: 30, y: 40 },
          size: { width: 40, height: 30 }
        },
        {
          id: "networking",
          name: " networking区",
          description: "商务交流区",
          position: { x: 70, y: 40 },
          size: { width: 20, height: 30 }
        }
      ]
    }
  ]
};