window.ANYCLEAR_P1_ONBOARD = {
  "meta": {
    "seed": 2026,
    "nominal_sensor": {
      "noise_sigma_m": 0.015,
      "dropout_prob": 0.03,
      "outlier_prob": 0.01,
      "delay_ticks": 1
    },
    "elapsed_sec": 840.5,
    "total_episodes": 5760
  },
  "summary": {
    "real12_priv": 97.71,
    "real12_onb": 83.54,
    "real12_cons": 97.097,
    "novel3_priv": 100.0,
    "novel3_onb": 97.5,
    "novel3_cons": 97.368,
    "stairs_priv": 100.0,
    "stairs_onb": 97.5,
    "stairs_cons": 90.605,
    "stairs_by_reg": {
      "S1_wide_tall": {
        "priv": 100.0,
        "onb": 100.0
      },
      "S2_narrow_yaw": {
        "priv": 100.0,
        "onb": 92.0
      },
      "S3_low_overhang": {
        "priv": 100.0,
        "onb": 100.0
      },
      "S4_coupled_splay": {
        "priv": 100.0,
        "onb": 98.0
      }
    },
    "nonconvex_onb": 99.38,
    "nonconvex_coll": 0.62,
    "nonconvex_cons": 99.318,
    "nonconvex_by_env": {
      "vaulted_arch": {
        "succ": 100.0,
        "coll": 0.0,
        "cons": 99.324
      },
      "stalactite_cave": {
        "succ": 97.5,
        "coll": 2.5,
        "cons": 99.485
      },
      "l_tunnel": {
        "succ": 100.0,
        "coll": 0.0,
        "cons": 99.132
      },
      "lidar_rubble": {
        "succ": 100.0,
        "coll": 0.0,
        "cons": 99.255
      }
    },
    "fpv_tilt_err_deg": 0.75,
    "map_ms_p50": 20.417
  },
  "stress_grid": [
    {
      "noise_cm": 0.0,
      "cells": [
        {
          "delay_ms": 0,
          "combined": 99.5,
          "urdf5": 99.0,
          "stairs5": 100.0,
          "cons": 83.514
        },
        {
          "delay_ms": 60,
          "combined": 99.0,
          "urdf5": 98.0,
          "stairs5": 100.0,
          "cons": 83.404
        },
        {
          "delay_ms": 120,
          "combined": 98.0,
          "urdf5": 96.0,
          "stairs5": 100.0,
          "cons": 83.315
        },
        {
          "delay_ms": 180,
          "combined": 96.0,
          "urdf5": 92.0,
          "stairs5": 100.0,
          "cons": 83.271
        }
      ]
    },
    {
      "noise_cm": 1.0,
      "cells": [
        {
          "delay_ms": 0,
          "combined": 99.5,
          "urdf5": 99.0,
          "stairs5": 100.0,
          "cons": 92.173
        },
        {
          "delay_ms": 60,
          "combined": 98.0,
          "urdf5": 97.0,
          "stairs5": 99.0,
          "cons": 92.021
        },
        {
          "delay_ms": 120,
          "combined": 98.0,
          "urdf5": 96.0,
          "stairs5": 100.0,
          "cons": 92.116
        },
        {
          "delay_ms": 180,
          "combined": 96.5,
          "urdf5": 93.0,
          "stairs5": 100.0,
          "cons": 91.864
        }
      ]
    },
    {
      "noise_cm": 2.0,
      "cells": [
        {
          "delay_ms": 0,
          "combined": 95.0,
          "urdf5": 94.0,
          "stairs5": 96.0,
          "cons": 94.939
        },
        {
          "delay_ms": 60,
          "combined": 95.0,
          "urdf5": 92.0,
          "stairs5": 98.0,
          "cons": 94.563
        },
        {
          "delay_ms": 120,
          "combined": 92.5,
          "urdf5": 89.0,
          "stairs5": 96.0,
          "cons": 94.712
        },
        {
          "delay_ms": 180,
          "combined": 93.5,
          "urdf5": 89.0,
          "stairs5": 98.0,
          "cons": 94.61
        }
      ]
    },
    {
      "noise_cm": 3.5,
      "cells": [
        {
          "delay_ms": 0,
          "combined": 86.0,
          "urdf5": 83.0,
          "stairs5": 89.0,
          "cons": 97.998
        },
        {
          "delay_ms": 60,
          "combined": 86.0,
          "urdf5": 82.0,
          "stairs5": 90.0,
          "cons": 97.595
        },
        {
          "delay_ms": 120,
          "combined": 87.5,
          "urdf5": 86.0,
          "stairs5": 89.0,
          "cons": 97.803
        },
        {
          "delay_ms": 180,
          "combined": 85.5,
          "urdf5": 82.0,
          "stairs5": 89.0,
          "cons": 97.762
        }
      ]
    },
    {
      "noise_cm": 5.0,
      "cells": [
        {
          "delay_ms": 0,
          "combined": 83.5,
          "urdf5": 81.0,
          "stairs5": 86.0,
          "cons": 98.993
        },
        {
          "delay_ms": 60,
          "combined": 81.0,
          "urdf5": 80.0,
          "stairs5": 82.0,
          "cons": 98.943
        },
        {
          "delay_ms": 120,
          "combined": 85.0,
          "urdf5": 83.0,
          "stairs5": 87.0,
          "cons": 98.831
        },
        {
          "delay_ms": 180,
          "combined": 86.5,
          "urdf5": 88.0,
          "stairs5": 85.0,
          "cons": 99.007
        }
      ]
    }
  ]
};
