var APP_DATA = {
  "scenes": [
    {
      "id": "0-360-01_front-view",
      "name": "360-01_front view",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.6511683334181742,
          "pitch": -0.025222988840848615,
          "rotation": 4.71238898038469,
          "target": "2-360-03_right-view"
        },
        {
          "yaw": -1.498717830003148,
          "pitch": -0.0008337555729678314,
          "rotation": 1.5707963267948966,
          "target": "1-360-02_left-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-360-02_left-view",
      "name": "360-02_left view",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.9490867501499096,
          "pitch": 0.0014786149132390847,
          "rotation": 4.71238898038469,
          "target": "0-360-01_front-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-360-03_right-view",
      "name": "360-03_Right view",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.039548763567442,
          "pitch": -0.014029235177744681,
          "rotation": 1.5707963267948966,
          "target": "0-360-01_front-view"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "AL WATAN TOWER EXTERIOR-360° TOUR_00",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
