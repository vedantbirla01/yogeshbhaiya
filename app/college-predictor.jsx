"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Search,
  MapPin,
  Users,
  GraduationCap,
  Building,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  MessageCircle,
  CheckCircle,
  Download,
} from "lucide-react"

// Updated college data with the exact JSON structure you provided
const collegeJsonData = [
  {
    "institute_code": "133",
    "institute_type": "GOVT",
    "institute_name": "ATAL BIHARI VAJPAYEE GOVERNMENT MEDICAL COLLEGE VIDISHA",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "41822",
        "closing_air_rank": "54446",
        "opening_neet_score": "633",
        "closing_neet_score": "621",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "34368",
        "closing_air_rank": "37445",
        "opening_neet_score": "641",
        "closing_neet_score": "638",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "133",
    "institute_type": "GOVT",
    "institute_name": "ATAL BIHARI VAJPAYEE GOVERNMENT MEDICAL COLLEGE VIDISHA",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "37124",
        "closing_air_rank": "37387",
        "opening_neet_score": "638",
        "closing_neet_score": "638",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "32818",
        "closing_air_rank": "35820",
        "opening_neet_score": "643",
        "closing_neet_score": "640",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "133",
    "institute_type": "GOVT",
    "institute_name": "ATAL BIHARI VAJPAYEE GOVERNMENT MEDICAL COLLEGE VIDISHA",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "152228",
        "closing_air_rank": "152781",
        "opening_neet_score": "539",
        "closing_neet_score": "538",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "106243",
        "closing_air_rank": "130507",
        "opening_neet_score": "575",
        "closing_neet_score": "555",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "133",
    "institute_type": "GOVT",
    "institute_name": "ATAL BIHARI VAJPAYEE GOVERNMENT MEDICAL COLLEGE VIDISHA",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "391337",
        "closing_air_rank": "399638",
        "opening_neet_score": "391",
        "closing_neet_score": "387",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "290378",
        "closing_air_rank": "290378",
        "opening_neet_score": "445",
        "closing_neet_score": "445",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "133",
    "institute_type": "GOVT",
    "institute_name": "ATAL BIHARI VAJPAYEE GOVERNMENT MEDICAL COLLEGE VIDISHA",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "31134",
        "closing_air_rank": "33112",
        "opening_neet_score": "645",
        "closing_neet_score": "642",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "15414",
        "closing_air_rank": "31818",
        "opening_neet_score": "665",
        "closing_neet_score": "644",
        "total_allotted": "10",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "136",
    "institute_type": "GOVT",
    "institute_name": "BIRSA MUNDA GOVERNMENT MEDICAL COLLEGE SHAHDOL",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "60104",
        "closing_air_rank": "60850",
        "opening_neet_score": "615",
        "closing_neet_score": "615",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "45391",
        "closing_air_rank": "50613",
        "opening_neet_score": "630",
        "closing_neet_score": "625",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "136",
    "institute_type": "GOVT",
    "institute_name": "BIRSA MUNDA GOVERNMENT MEDICAL COLLEGE SHAHDOL",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "53244",
        "closing_air_rank": "53244",
        "opening_neet_score": "622",
        "closing_neet_score": "622",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "44429",
        "closing_air_rank": "48135",
        "opening_neet_score": "630",
        "closing_neet_score": "627",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "136",
    "institute_type": "GOVT",
    "institute_name": "BIRSA MUNDA GOVERNMENT MEDICAL COLLEGE SHAHDOL",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "183806",
        "closing_air_rank": "183806",
        "opening_neet_score": "515",
        "closing_neet_score": "515",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "165393",
        "closing_air_rank": "167065",
        "opening_neet_score": "529",
        "closing_neet_score": "527",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "136",
    "institute_type": "GOVT",
    "institute_name": "BIRSA MUNDA GOVERNMENT MEDICAL COLLEGE SHAHDOL",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "402587",
        "closing_air_rank": "422678",
        "opening_neet_score": "386",
        "closing_neet_score": "376",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "360516",
        "closing_air_rank": "369229",
        "opening_neet_score": "407",
        "closing_neet_score": "402",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "136",
    "institute_type": "GOVT",
    "institute_name": "BIRSA MUNDA GOVERNMENT MEDICAL COLLEGE SHAHDOL",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "50783",
        "closing_air_rank": "52187",
        "opening_neet_score": "624",
        "closing_neet_score": "623",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "41642",
        "closing_air_rank": "42807",
        "opening_neet_score": "633",
        "closing_neet_score": "632",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "106",
    "institute_type": "GOVT",
    "institute_name": "BUNDELKHAND MEDICAL COLLEGE SAGAR",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "43114",
        "closing_air_rank": "43114",
        "opening_neet_score": "632",
        "closing_neet_score": "632",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "35095",
        "closing_air_rank": "36297",
        "opening_neet_score": "640",
        "closing_neet_score": "639",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "106",
    "institute_type": "GOVT",
    "institute_name": "BUNDELKHAND MEDICAL COLLEGE SAGAR",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "36858",
        "closing_air_rank": "36858",
        "opening_neet_score": "638",
        "closing_neet_score": "638",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "33503",
        "closing_air_rank": "33873",
        "opening_neet_score": "642",
        "closing_neet_score": "642",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "106",
    "institute_type": "GOVT",
    "institute_name": "BUNDELKHAND MEDICAL COLLEGE SAGAR",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "161486",
        "closing_air_rank": "178231",
        "opening_neet_score": "532",
        "closing_neet_score": "519",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "126175",
        "closing_air_rank": "128679",
        "opening_neet_score": "559",
        "closing_neet_score": "557",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "106",
    "institute_type": "GOVT",
    "institute_name": "BUNDELKHAND MEDICAL COLLEGE SAGAR",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "393635",
        "closing_air_rank": "401890",
        "opening_neet_score": "390",
        "closing_neet_score": "386",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "320230",
        "closing_air_rank": "344879",
        "opening_neet_score": "428",
        "closing_neet_score": "415",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "106",
    "institute_type": "GOVT",
    "institute_name": "BUNDELKHAND MEDICAL COLLEGE SAGAR",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "29221",
        "closing_air_rank": "32934",
        "opening_neet_score": "647",
        "closing_neet_score": "643",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "21080",
        "closing_air_rank": "29868",
        "opening_neet_score": "657",
        "closing_neet_score": "646",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "137",
    "institute_type": "GOVT",
    "institute_name": "CHHINDWARA INSTITUTE OF MEDICAL SCIENCES CHHINDWARA",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "54924",
        "closing_air_rank": "54924",
        "opening_neet_score": "620",
        "closing_neet_score": "620",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "47728",
        "closing_air_rank": "48766",
        "opening_neet_score": "627",
        "closing_neet_score": "626",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "137",
    "institute_type": "GOVT",
    "institute_name": "CHHINDWARA INSTITUTE OF MEDICAL SCIENCES CHHINDWARA",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "47894",
        "closing_air_rank": "51266",
        "opening_neet_score": "627",
        "closing_neet_score": "624",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "137",
    "institute_type": "GOVT",
    "institute_name": "CHHINDWARA INSTITUTE OF MEDICAL SCIENCES CHHINDWARA",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "151033",
        "closing_air_rank": "151033",
        "opening_neet_score": "540",
        "closing_neet_score": "540",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "161161",
        "closing_air_rank": "161161",
        "opening_neet_score": "532",
        "closing_neet_score": "532",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "137",
    "institute_type": "GOVT",
    "institute_name": "CHHINDWARA INSTITUTE OF MEDICAL SCIENCES CHHINDWARA",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "407976",
        "closing_air_rank": "423068",
        "opening_neet_score": "383",
        "closing_neet_score": "376",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "137",
    "institute_type": "GOVT",
    "institute_name": "CHHINDWARA INSTITUTE OF MEDICAL SCIENCES CHHINDWARA",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "41642",
        "closing_air_rank": "44483",
        "opening_neet_score": "633",
        "closing_neet_score": "630",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "36260",
        "closing_air_rank": "40252",
        "opening_neet_score": "639",
        "closing_neet_score": "635",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "102",
    "institute_type": "GOVT",
    "institute_name": "GAJRA RAJA MEDICAL COLLEGE GWALIOR",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "31835",
        "closing_air_rank": "31835",
        "opening_neet_score": "644",
        "closing_neet_score": "644",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "24508",
        "closing_air_rank": "27520",
        "opening_neet_score": "652",
        "closing_neet_score": "649",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "102",
    "institute_type": "GOVT",
    "institute_name": "GAJRA RAJA MEDICAL COLLEGE GWALIOR",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "136585",
        "closing_air_rank": "136585",
        "opening_neet_score": "551",
        "closing_neet_score": "551",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "70552",
        "closing_air_rank": "107083",
        "opening_neet_score": "606",
        "closing_neet_score": "575",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "102",
    "institute_type": "GOVT",
    "institute_name": "GAJRA RAJA MEDICAL COLLEGE GWALIOR",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "388337",
        "closing_air_rank": "394357",
        "opening_neet_score": "393",
        "closing_neet_score": "390",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "102",
    "institute_type": "GOVT",
    "institute_name": "GAJRA RAJA MEDICAL COLLEGE GWALIOR",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "21466",
        "closing_air_rank": "25385",
        "opening_neet_score": "656",
        "closing_neet_score": "651",
        "total_allotted": "8",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "7718",
        "closing_air_rank": "21006",
        "opening_neet_score": "680",
        "closing_neet_score": "657",
        "total_allotted": "14",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "101",
    "institute_type": "GOVT",
    "institute_name": "GANDHI MEDICAL COLLEGE BHOPAL",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "22073",
        "closing_air_rank": "22073",
        "opening_neet_score": "656",
        "closing_neet_score": "656",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "19118",
        "closing_air_rank": "19118",
        "opening_neet_score": "660",
        "closing_neet_score": "660",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "101",
    "institute_type": "GOVT",
    "institute_name": "GANDHI MEDICAL COLLEGE BHOPAL",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "16969",
        "closing_air_rank": "17080",
        "opening_neet_score": "663",
        "closing_neet_score": "662",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "16632",
        "closing_air_rank": "16687",
        "opening_neet_score": "663",
        "closing_neet_score": "663",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "101",
    "institute_type": "GOVT",
    "institute_name": "GANDHI MEDICAL COLLEGE BHOPAL",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "107784",
        "closing_air_rank": "112679",
        "opening_neet_score": "574",
        "closing_neet_score": "570",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "65931",
        "closing_air_rank": "78664",
        "opening_neet_score": "610",
        "closing_neet_score": "599",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "101",
    "institute_type": "GOVT",
    "institute_name": "GANDHI MEDICAL COLLEGE BHOPAL",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "262248",
        "closing_air_rank": "322315",
        "opening_neet_score": "462",
        "closing_neet_score": "427",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "239131",
        "closing_air_rank": "239131",
        "opening_neet_score": "477",
        "closing_neet_score": "477",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "101",
    "institute_type": "GOVT",
    "institute_name": "GANDHI MEDICAL COLLEGE BHOPAL",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "14686",
        "closing_air_rank": "15284",
        "opening_neet_score": "666",
        "closing_neet_score": "665",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "13210",
        "closing_air_rank": "14625",
        "opening_neet_score": "669",
        "closing_neet_score": "666",
        "total_allotted": "13",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "134",
    "institute_type": "GOVT",
    "institute_name": "GOVERMENT MEDICAL COLLEGE RATLAM",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "42436",
        "closing_air_rank": "57329",
        "opening_neet_score": "632",
        "closing_neet_score": "618",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "34023",
        "closing_air_rank": "41808",
        "opening_neet_score": "641",
        "closing_neet_score": "633",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "134",
    "institute_type": "GOVT",
    "institute_name": "GOVERMENT MEDICAL COLLEGE RATLAM",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "39511",
        "closing_air_rank": "41367",
        "opening_neet_score": "636",
        "closing_neet_score": "634",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "33708",
        "closing_air_rank": "37697",
        "opening_neet_score": "642",
        "closing_neet_score": "637",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "134",
    "institute_type": "GOVT",
    "institute_name": "GOVERMENT MEDICAL COLLEGE RATLAM",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "147813",
        "closing_air_rank": "171245",
        "opening_neet_score": "542",
        "closing_neet_score": "524",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "136789",
        "closing_air_rank": "147344",
        "opening_neet_score": "550",
        "closing_neet_score": "542",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "134",
    "institute_type": "GOVT",
    "institute_name": "GOVERMENT MEDICAL COLLEGE RATLAM",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "363804",
        "closing_air_rank": "394122",
        "opening_neet_score": "405",
        "closing_neet_score": "390",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "272056",
        "closing_air_rank": "290192",
        "opening_neet_score": "456",
        "closing_neet_score": "445",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "134",
    "institute_type": "GOVT",
    "institute_name": "GOVERMENT MEDICAL COLLEGE RATLAM",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "34142",
        "closing_air_rank": "38189",
        "opening_neet_score": "641",
        "closing_neet_score": "637",
        "total_allotted": "11",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "22306",
        "closing_air_rank": "33593",
        "opening_neet_score": "655",
        "closing_neet_score": "642",
        "total_allotted": "11",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "132",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE DATIA",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "57402",
        "closing_air_rank": "59368",
        "opening_neet_score": "618",
        "closing_neet_score": "616",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "43114",
        "closing_air_rank": "47508",
        "opening_neet_score": "632",
        "closing_neet_score": "627",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "132",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE DATIA",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "50837",
        "closing_air_rank": "50837",
        "opening_neet_score": "624",
        "closing_neet_score": "624",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "45187",
        "closing_air_rank": "45916",
        "opening_neet_score": "630",
        "closing_neet_score": "629",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "132",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE DATIA",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "184567",
        "closing_air_rank": "186496",
        "opening_neet_score": "514",
        "closing_neet_score": "513",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "127113",
        "closing_air_rank": "160329",
        "opening_neet_score": "558",
        "closing_neet_score": "532",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "132",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE DATIA",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "390578",
        "closing_air_rank": "416495",
        "opening_neet_score": "392",
        "closing_neet_score": "379",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "369496",
        "closing_air_rank": "369520",
        "opening_neet_score": "402",
        "closing_neet_score": "402",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "132",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE DATIA",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "45186",
        "closing_air_rank": "50482",
        "opening_neet_score": "630",
        "closing_neet_score": "625",
        "total_allotted": "11",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "34955",
        "closing_air_rank": "42536",
        "opening_neet_score": "640",
        "closing_neet_score": "632",
        "total_allotted": "7",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "141",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE SATNA",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "58221",
        "closing_air_rank": "62076",
        "opening_neet_score": "617",
        "closing_neet_score": "614",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "52641",
        "closing_air_rank": "53456",
        "opening_neet_score": "622",
        "closing_neet_score": "621",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "141",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE SATNA",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "53567",
        "closing_air_rank": "54294",
        "opening_neet_score": "621",
        "closing_neet_score": "621",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "48149",
        "closing_air_rank": "49215",
        "opening_neet_score": "627",
        "closing_neet_score": "626",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "141",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE SATNA",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "183490",
        "closing_air_rank": "194106",
        "opening_neet_score": "515",
        "closing_neet_score": "508",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "161486",
        "closing_air_rank": "170954",
        "opening_neet_score": "532",
        "closing_neet_score": "524",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "141",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE SATNA",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "380047",
        "closing_air_rank": "414175",
        "opening_neet_score": "397",
        "closing_neet_score": "380",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "377359",
        "closing_air_rank": "388335",
        "opening_neet_score": "398",
        "closing_neet_score": "393",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "141",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE SATNA",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "41345",
        "closing_air_rank": "53477",
        "opening_neet_score": "634",
        "closing_neet_score": "621",
        "total_allotted": "14",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "36475",
        "closing_air_rank": "47416",
        "opening_neet_score": "639",
        "closing_neet_score": "627",
        "total_allotted": "7",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "144",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE SEONI",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "60550",
        "closing_air_rank": "62369",
        "opening_neet_score": "615",
        "closing_neet_score": "613",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "52400",
        "closing_air_rank": "55870",
        "opening_neet_score": "622",
        "closing_neet_score": "619",
        "total_allotted": "7",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "144",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE SEONI",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "54201",
        "closing_air_rank": "54210",
        "opening_neet_score": "621",
        "closing_neet_score": "621",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "51118",
        "closing_air_rank": "52279",
        "opening_neet_score": "624",
        "closing_neet_score": "623",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "144",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE SEONI",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "401671",
        "closing_air_rank": "410854",
        "opening_neet_score": "386",
        "closing_neet_score": "382",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "322871",
        "closing_air_rank": "387592",
        "opening_neet_score": "427",
        "closing_neet_score": "393",
        "total_allotted": "10",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "144",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE SEONI",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "52483",
        "closing_air_rank": "53945",
        "opening_neet_score": "622",
        "closing_neet_score": "621",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "48247",
        "closing_air_rank": "50837",
        "opening_neet_score": "626",
        "closing_neet_score": "624",
        "total_allotted": "18",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "103",
    "institute_type": "GOVT",
    "institute_name": "MAHATMA GANDHI MEMORIAL MEDICAL COLLEGE INDORE",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "13266",
        "closing_air_rank": "13266",
        "opening_neet_score": "669",
        "closing_neet_score": "669",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "103",
    "institute_type": "GOVT",
    "institute_name": "MAHATMA GANDHI MEMORIAL MEDICAL COLLEGE INDORE",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "87769",
        "closing_air_rank": "87769",
        "opening_neet_score": "591",
        "closing_neet_score": "591",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "59466",
        "closing_air_rank": "60488",
        "opening_neet_score": "616",
        "closing_neet_score": "615",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "103",
    "institute_type": "GOVT",
    "institute_name": "MAHATMA GANDHI MEMORIAL MEDICAL COLLEGE INDORE",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "209492",
        "closing_air_rank": "239356",
        "opening_neet_score": "497",
        "closing_neet_score": "477",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "43288",
        "closing_air_rank": "43288",
        "opening_neet_score": "632",
        "closing_neet_score": "632",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "103",
    "institute_type": "GOVT",
    "institute_name": "MAHATMA GANDHI MEMORIAL MEDICAL COLLEGE INDORE",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "10556",
        "closing_air_rank": "12982",
        "opening_neet_score": "673",
        "closing_neet_score": "670",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "4324",
        "closing_air_rank": "10014",
        "opening_neet_score": "687",
        "closing_neet_score": "675",
        "total_allotted": "13",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "135",
    "institute_type": "GOVT",
    "institute_name": "NANDKUMAR SINGH CHOUHAN GOVERNMENT MEDICAL COLLEGE KHANDWA",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "58505",
        "closing_air_rank": "58682",
        "opening_neet_score": "617",
        "closing_neet_score": "617",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "135",
    "institute_type": "GOVT",
    "institute_name": "NANDKUMAR SINGH CHOUHAN GOVERNMENT MEDICAL COLLEGE KHANDWA",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "42553",
        "closing_air_rank": "47328",
        "opening_neet_score": "632",
        "closing_neet_score": "627",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "135",
    "institute_type": "GOVT",
    "institute_name": "NANDKUMAR SINGH CHOUHAN GOVERNMENT MEDICAL COLLEGE KHANDWA",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "167270",
        "closing_air_rank": "183471",
        "opening_neet_score": "527",
        "closing_neet_score": "515",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "107145",
        "closing_air_rank": "160602",
        "opening_neet_score": "574",
        "closing_neet_score": "532",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "135",
    "institute_type": "GOVT",
    "institute_name": "NANDKUMAR SINGH CHOUHAN GOVERNMENT MEDICAL COLLEGE KHANDWA",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "398046",
        "closing_air_rank": "409964",
        "opening_neet_score": "388",
        "closing_neet_score": "382",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "135",
    "institute_type": "GOVT",
    "institute_name": "NANDKUMAR SINGH CHOUHAN GOVERNMENT MEDICAL COLLEGE KHANDWA",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "38982",
        "closing_air_rank": "40344",
        "opening_neet_score": "636",
        "closing_neet_score": "635",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "35079",
        "closing_air_rank": "38587",
        "opening_neet_score": "640",
        "closing_neet_score": "636",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "104",
    "institute_type": "GOVT",
    "institute_name": "NETAJI SUBHASH CHANDRA BOSE MEDICAL COLLEGE JABALPUR",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "32174",
        "closing_air_rank": "32174",
        "opening_neet_score": "644",
        "closing_neet_score": "644",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "22170",
        "closing_air_rank": "22170",
        "opening_neet_score": "655",
        "closing_neet_score": "655",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "104",
    "institute_type": "GOVT",
    "institute_name": "NETAJI SUBHASH CHANDRA BOSE MEDICAL COLLEGE JABALPUR",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "30712",
        "closing_air_rank": "30712",
        "opening_neet_score": "645",
        "closing_neet_score": "645",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "22853",
        "closing_air_rank": "25353",
        "opening_neet_score": "655",
        "closing_neet_score": "651",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "104",
    "institute_type": "GOVT",
    "institute_name": "NETAJI SUBHASH CHANDRA BOSE MEDICAL COLLEGE JABALPUR",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "107514",
        "closing_air_rank": "126129",
        "opening_neet_score": "574",
        "closing_neet_score": "559",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "79041",
        "closing_air_rank": "105722",
        "opening_neet_score": "598",
        "closing_neet_score": "575",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "104",
    "institute_type": "GOVT",
    "institute_name": "NETAJI SUBHASH CHANDRA BOSE MEDICAL COLLEGE JABALPUR",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "334889",
        "closing_air_rank": "388598",
        "opening_neet_score": "420",
        "closing_neet_score": "393",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "223391",
        "closing_air_rank": "242888",
        "opening_neet_score": "488",
        "closing_neet_score": "475",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "104",
    "institute_type": "GOVT",
    "institute_name": "NETAJI SUBHASH CHANDRA BOSE MEDICAL COLLEGE JABALPUR",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "18769",
        "closing_air_rank": "23832",
        "opening_neet_score": "660",
        "closing_neet_score": "654",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "15317",
        "closing_air_rank": "20335",
        "opening_neet_score": "665",
        "closing_neet_score": "658",
        "total_allotted": "10",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "138",
    "institute_type": "GOVT",
    "institute_name": "SHRIMANT RAJMATA VIJAYARAJE SCINDIA MEDICAL COLLEGE SHIVPURI",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "48852",
        "closing_air_rank": "48852",
        "opening_neet_score": "626",
        "closing_neet_score": "626",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "138",
    "institute_type": "GOVT",
    "institute_name": "SHRIMANT RAJMATA VIJAYARAJE SCINDIA MEDICAL COLLEGE SHIVPURI",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "179230",
        "closing_air_rank": "179230",
        "opening_neet_score": "518",
        "closing_neet_score": "518",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "141423",
        "closing_air_rank": "147889",
        "opening_neet_score": "547",
        "closing_neet_score": "542",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "138",
    "institute_type": "GOVT",
    "institute_name": "SHRIMANT RAJMATA VIJAYARAJE SCINDIA MEDICAL COLLEGE SHIVPURI",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "425628",
        "closing_air_rank": "427225",
        "opening_neet_score": "375",
        "closing_neet_score": "374",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "340648",
        "closing_air_rank": "340648",
        "opening_neet_score": "417",
        "closing_neet_score": "417",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "138",
    "institute_type": "GOVT",
    "institute_name": "SHRIMANT RAJMATA VIJAYARAJE SCINDIA MEDICAL COLLEGE SHIVPURI",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "42103",
        "closing_air_rank": "46639",
        "opening_neet_score": "633",
        "closing_neet_score": "628",
        "total_allotted": "8",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "29081",
        "closing_air_rank": "40173",
        "opening_neet_score": "647",
        "closing_neet_score": "635",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "105",
    "institute_type": "GOVT",
    "institute_name": "SHYAM SHAH MEDICAL COLLEGE REWA",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "38667",
        "closing_air_rank": "38667",
        "opening_neet_score": "636",
        "closing_neet_score": "636",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "105",
    "institute_type": "GOVT",
    "institute_name": "SHYAM SHAH MEDICAL COLLEGE REWA",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "179016",
        "closing_air_rank": "179253",
        "opening_neet_score": "518",
        "closing_neet_score": "518",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "108046",
        "closing_air_rank": "119398",
        "opening_neet_score": "574",
        "closing_neet_score": "564",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "105",
    "institute_type": "GOVT",
    "institute_name": "SHYAM SHAH MEDICAL COLLEGE REWA",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "398912",
        "closing_air_rank": "413173",
        "opening_neet_score": "388",
        "closing_neet_score": "381",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "314973",
        "closing_air_rank": "339978",
        "opening_neet_score": "431",
        "closing_neet_score": "418",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "105",
    "institute_type": "GOVT",
    "institute_name": "SHYAM SHAH MEDICAL COLLEGE REWA",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "28320",
        "closing_air_rank": "36833",
        "opening_neet_score": "648",
        "closing_neet_score": "639",
        "total_allotted": "11",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "22161",
        "closing_air_rank": "26669",
        "opening_neet_score": "655",
        "closing_neet_score": "650",
        "total_allotted": "10",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "143",
    "institute_type": "GOVT",
    "institute_name": "SUNDERLAL PATWA GOVERNMENT MEDICAL COLLEGE MANDSAUR",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "60160",
        "closing_air_rank": "60160",
        "opening_neet_score": "615",
        "closing_neet_score": "615",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "50546",
        "closing_air_rank": "54446",
        "opening_neet_score": "625",
        "closing_neet_score": "621",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "143",
    "institute_type": "GOVT",
    "institute_name": "SUNDERLAL PATWA GOVERNMENT MEDICAL COLLEGE MANDSAUR",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "53887",
        "closing_air_rank": "54118",
        "opening_neet_score": "621",
        "closing_neet_score": "621",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "50693",
        "closing_air_rank": "52370",
        "opening_neet_score": "624",
        "closing_neet_score": "622",
        "total_allotted": "10",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "143",
    "institute_type": "GOVT",
    "institute_name": "SUNDERLAL PATWA GOVERNMENT MEDICAL COLLEGE MANDSAUR",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "179483",
        "closing_air_rank": "190569",
        "opening_neet_score": "518",
        "closing_neet_score": "510",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "162473",
        "closing_air_rank": "171696",
        "opening_neet_score": "531",
        "closing_neet_score": "524",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "143",
    "institute_type": "GOVT",
    "institute_name": "SUNDERLAL PATWA GOVERNMENT MEDICAL COLLEGE MANDSAUR",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "391684",
        "closing_air_rank": "398410",
        "opening_neet_score": "391",
        "closing_neet_score": "388",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "350019",
        "closing_air_rank": "369426",
        "opening_neet_score": "412",
        "closing_neet_score": "402",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "143",
    "institute_type": "GOVT",
    "institute_name": "SUNDERLAL PATWA GOVERNMENT MEDICAL COLLEGE MANDSAUR",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "44468",
        "closing_air_rank": "53724",
        "opening_neet_score": "630",
        "closing_neet_score": "621",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "38807",
        "closing_air_rank": "50482",
        "opening_neet_score": "636",
        "closing_neet_score": "625",
        "total_allotted": "16",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "145",
    "institute_type": "GOVT",
    "institute_name": "VIRENDRA KUMAR SAKHLECHA GOVERNMENT MEDICAL COLLEGE NEEMUCH",
    "course": "MBBS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "59922",
        "closing_air_rank": "59922",
        "opening_neet_score": "615",
        "closing_neet_score": "615",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "54929",
        "closing_air_rank": "56175",
        "opening_neet_score": "620",
        "closing_neet_score": "619",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "145",
    "institute_type": "GOVT",
    "institute_name": "VIRENDRA KUMAR SAKHLECHA GOVERNMENT MEDICAL COLLEGE NEEMUCH",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "54179",
        "closing_air_rank": "54179",
        "opening_neet_score": "621",
        "closing_neet_score": "621",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "52546",
        "closing_air_rank": "53052",
        "opening_neet_score": "622",
        "closing_neet_score": "622",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "145",
    "institute_type": "GOVT",
    "institute_name": "VIRENDRA KUMAR SAKHLECHA GOVERNMENT MEDICAL COLLEGE NEEMUCH",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "174035",
        "closing_air_rank": "174035",
        "opening_neet_score": "522",
        "closing_neet_score": "522",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "173863",
        "closing_air_rank": "178173",
        "opening_neet_score": "522",
        "closing_neet_score": "519",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "145",
    "institute_type": "GOVT",
    "institute_name": "VIRENDRA KUMAR SAKHLECHA GOVERNMENT MEDICAL COLLEGE NEEMUCH",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "408072",
        "closing_air_rank": "409994",
        "opening_neet_score": "383",
        "closing_neet_score": "382",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "373251",
        "closing_air_rank": "385601",
        "opening_neet_score": "400",
        "closing_neet_score": "394",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "145",
    "institute_type": "GOVT",
    "institute_name": "VIRENDRA KUMAR SAKHLECHA GOVERNMENT MEDICAL COLLEGE NEEMUCH",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "35920",
        "closing_air_rank": "53631",
        "opening_neet_score": "640",
        "closing_neet_score": "621",
        "total_allotted": "7",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "45018",
        "closing_air_rank": "52187",
        "opening_neet_score": "630",
        "closing_neet_score": "623",
        "total_allotted": "21",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "107",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT AUTONOMOUS COLLEGE OF DENTISTRY INDORE",
    "course": "BDS",
    "category": "EWS/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "134509",
        "closing_air_rank": "149936",
        "opening_neet_score": "552",
        "closing_neet_score": "540",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "68502",
        "closing_air_rank": "68502",
        "opening_neet_score": "608",
        "closing_neet_score": "608",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "107",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT AUTONOMOUS COLLEGE OF DENTISTRY INDORE",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "129488",
        "closing_air_rank": "136779",
        "opening_neet_score": "556",
        "closing_neet_score": "550",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "67359",
        "closing_air_rank": "121956",
        "opening_neet_score": "609",
        "closing_neet_score": "562",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "107",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT AUTONOMOUS COLLEGE OF DENTISTRY INDORE",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "231539",
        "closing_air_rank": "375877",
        "opening_neet_score": "482",
        "closing_neet_score": "399",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "161209",
        "closing_air_rank": "208522",
        "opening_neet_score": "532",
        "closing_neet_score": "498",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "107",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT AUTONOMOUS COLLEGE OF DENTISTRY INDORE",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "569675",
        "closing_air_rank": "858666",
        "opening_neet_score": "315",
        "closing_neet_score": "226",
        "total_allotted": "9",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "393635",
        "closing_air_rank": "423403",
        "opening_neet_score": "390",
        "closing_neet_score": "376",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "107",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT AUTONOMOUS COLLEGE OF DENTISTRY INDORE",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "72158",
        "closing_air_rank": "100842",
        "opening_neet_score": "605",
        "closing_neet_score": "580",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "53668",
        "closing_air_rank": "66819",
        "opening_neet_score": "621",
        "closing_neet_score": "609",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "114",
    "institute_type": "Private",
    "institute_name": "AMALTAS INSTITUTE OF MEDICAL SCIENCES DEWAS",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "126661",
        "closing_air_rank": "130121",
        "opening_neet_score": "559",
        "closing_neet_score": "556",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "111983",
        "closing_air_rank": "116245",
        "opening_neet_score": "570",
        "closing_neet_score": "567",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "114",
    "institute_type": "Private",
    "institute_name": "AMALTAS INSTITUTE OF MEDICAL SCIENCES DEWAS",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "297233",
        "closing_air_rank": "319859",
        "opening_neet_score": "441",
        "closing_neet_score": "429",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "208543",
        "closing_air_rank": "278637",
        "opening_neet_score": "498",
        "closing_neet_score": "452",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "114",
    "institute_type": "Private",
    "institute_name": "AMALTAS INSTITUTE OF MEDICAL SCIENCES DEWAS",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "554254",
        "closing_air_rank": "645053",
        "opening_neet_score": "321",
        "closing_neet_score": "289",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "429242",
        "closing_air_rank": "458134",
        "opening_neet_score": "373",
        "closing_neet_score": "360",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "114",
    "institute_type": "Private",
    "institute_name": "AMALTAS INSTITUTE OF MEDICAL SCIENCES DEWAS",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "110268",
        "closing_air_rank": "125409",
        "opening_neet_score": "572",
        "closing_neet_score": "560",
        "total_allotted": "18",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "66019",
        "closing_air_rank": "110156",
        "opening_neet_score": "610",
        "closing_neet_score": "572",
        "total_allotted": "19",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "116",
    "institute_type": "Private",
    "institute_name": "CHIRAYU MEDICAL COLLEGE AND HOSPITAL BHOPAL",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "79791",
        "closing_air_rank": "85061",
        "opening_neet_score": "598",
        "closing_neet_score": "593",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "65473",
        "closing_air_rank": "65859",
        "opening_neet_score": "610",
        "closing_neet_score": "610",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "116",
    "institute_type": "Private",
    "institute_name": "CHIRAYU MEDICAL COLLEGE AND HOSPITAL BHOPAL",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "253620",
        "closing_air_rank": "253620",
        "opening_neet_score": "468",
        "closing_neet_score": "468",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "185451",
        "closing_air_rank": "207076",
        "opening_neet_score": "514",
        "closing_neet_score": "499",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "116",
    "institute_type": "Private",
    "institute_name": "CHIRAYU MEDICAL COLLEGE AND HOSPITAL BHOPAL",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "476208",
        "closing_air_rank": "523659",
        "opening_neet_score": "353",
        "closing_neet_score": "333",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "400035",
        "closing_air_rank": "416149",
        "opening_neet_score": "387",
        "closing_neet_score": "380",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "116",
    "institute_type": "Private",
    "institute_name": "CHIRAYU MEDICAL COLLEGE AND HOSPITAL BHOPAL",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "53173",
        "closing_air_rank": "79210",
        "opening_neet_score": "622",
        "closing_neet_score": "598",
        "total_allotted": "15",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "55010",
        "closing_air_rank": "64462",
        "opening_neet_score": "620",
        "closing_neet_score": "611",
        "total_allotted": "11",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "111",
    "institute_type": "Private",
    "institute_name": "INDEX MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTER INDORE",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "114659",
        "closing_air_rank": "122733",
        "opening_neet_score": "568",
        "closing_neet_score": "562",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "90413",
        "closing_air_rank": "103220",
        "opening_neet_score": "589",
        "closing_neet_score": "578",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "111",
    "institute_type": "Private",
    "institute_name": "INDEX MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTER INDORE",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "283648",
        "closing_air_rank": "329937",
        "opening_neet_score": "449",
        "closing_neet_score": "423",
        "total_allotted": "7",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "244595",
        "closing_air_rank": "296529",
        "opening_neet_score": "474",
        "closing_neet_score": "442",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "111",
    "institute_type": "Private",
    "institute_name": "INDEX MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTER INDORE",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "536574",
        "closing_air_rank": "629407",
        "opening_neet_score": "328",
        "closing_neet_score": "294",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "425628",
        "closing_air_rank": "501224",
        "opening_neet_score": "375",
        "closing_neet_score": "342",
        "total_allotted": "15",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "111",
    "institute_type": "Private",
    "institute_name": "INDEX MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTER INDORE",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "76536",
        "closing_air_rank": "113870",
        "opening_neet_score": "601",
        "closing_neet_score": "569",
        "total_allotted": "19",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "63646",
        "closing_air_rank": "89767",
        "opening_neet_score": "612",
        "closing_neet_score": "589",
        "total_allotted": "16",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "112",
    "institute_type": "Private",
    "institute_name": "LN MEDICAL COLLEGE BHOPAL",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "93658",
        "closing_air_rank": "96154",
        "opening_neet_score": "586",
        "closing_neet_score": "584",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "74380",
        "closing_air_rank": "84489",
        "opening_neet_score": "602",
        "closing_neet_score": "594",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "112",
    "institute_type": "Private",
    "institute_name": "LN MEDICAL COLLEGE BHOPAL",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "263825",
        "closing_air_rank": "292985",
        "opening_neet_score": "461",
        "closing_neet_score": "444",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "228833",
        "closing_air_rank": "261615",
        "opening_neet_score": "484",
        "closing_neet_score": "463",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "112",
    "institute_type": "Private",
    "institute_name": "LN MEDICAL COLLEGE BHOPAL",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "605878",
        "closing_air_rank": "649848",
        "opening_neet_score": "302",
        "closing_neet_score": "287",
        "total_allotted": "7",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "431686",
        "closing_air_rank": "467964",
        "opening_neet_score": "372",
        "closing_neet_score": "356",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "112",
    "institute_type": "Private",
    "institute_name": "LN MEDICAL COLLEGE BHOPAL",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "80286",
        "closing_air_rank": "90929",
        "opening_neet_score": "597",
        "closing_neet_score": "588",
        "total_allotted": "10",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "63559",
        "closing_air_rank": "73380",
        "opening_neet_score": "612",
        "closing_neet_score": "603",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "140",
    "institute_type": "Private",
    "institute_name": "LNCT MEDICAL COLLEGE AND SEWAKUNJ HOSPITAL INDORE",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "118474",
        "closing_air_rank": "119639",
        "opening_neet_score": "565",
        "closing_neet_score": "564",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "107328",
        "closing_air_rank": "109275",
        "opening_neet_score": "574",
        "closing_neet_score": "573",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "140",
    "institute_type": "Private",
    "institute_name": "LNCT MEDICAL COLLEGE AND SEWAKUNJ HOSPITAL INDORE",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "285046",
        "closing_air_rank": "305777",
        "opening_neet_score": "449",
        "closing_neet_score": "436",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "255994",
        "closing_air_rank": "270246",
        "opening_neet_score": "466",
        "closing_neet_score": "458",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "140",
    "institute_type": "Private",
    "institute_name": "LNCT MEDICAL COLLEGE AND SEWAKUNJ HOSPITAL INDORE",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "452610",
        "closing_air_rank": "653886",
        "opening_neet_score": "363",
        "closing_neet_score": "286",
        "total_allotted": "8",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "431633",
        "closing_air_rank": "513964",
        "opening_neet_score": "372",
        "closing_neet_score": "337",
        "total_allotted": "13",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "140",
    "institute_type": "Private",
    "institute_name": "LNCT MEDICAL COLLEGE AND SEWAKUNJ HOSPITAL INDORE",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "66181",
        "closing_air_rank": "112691",
        "opening_neet_score": "610",
        "closing_neet_score": "570",
        "total_allotted": "7",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "72174",
        "closing_air_rank": "106008",
        "opening_neet_score": "605",
        "closing_neet_score": "575",
        "total_allotted": "18",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "139",
    "institute_type": "Private",
    "institute_name": "MAHAVEER INSTITUTE OF MEDICAL SCIENCES AND RESEARCH BHOPAL",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "102497",
        "closing_air_rank": "107328",
        "opening_neet_score": "578",
        "closing_neet_score": "574",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "87500",
        "closing_air_rank": "95641",
        "opening_neet_score": "591",
        "closing_neet_score": "584",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "139",
    "institute_type": "Private",
    "institute_name": "MAHAVEER INSTITUTE OF MEDICAL SCIENCES AND RESEARCH BHOPAL",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "282385",
        "closing_air_rank": "301878",
        "opening_neet_score": "450",
        "closing_neet_score": "439",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "187557",
        "closing_air_rank": "245184",
        "opening_neet_score": "512",
        "closing_neet_score": "473",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "139",
    "institute_type": "Private",
    "institute_name": "MAHAVEER INSTITUTE OF MEDICAL SCIENCES AND RESEARCH BHOPAL",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "559271",
        "closing_air_rank": "623137",
        "opening_neet_score": "319",
        "closing_neet_score": "296",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "420872",
        "closing_air_rank": "521375",
        "opening_neet_score": "377",
        "closing_neet_score": "334",
        "total_allotted": "7",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "139",
    "institute_type": "Private",
    "institute_name": "MAHAVEER INSTITUTE OF MEDICAL SCIENCES AND RESEARCH BHOPAL",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "73201",
        "closing_air_rank": "101871",
        "opening_neet_score": "604",
        "closing_neet_score": "579",
        "total_allotted": "9",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "58287",
        "closing_air_rank": "83445",
        "opening_neet_score": "617",
        "closing_neet_score": "595",
        "total_allotted": "14",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "108",
    "institute_type": "Private",
    "institute_name": "PEOPLES COLLEGE OF MEDICAL SCIENCE BHOPAL",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "86496",
        "closing_air_rank": "86496",
        "opening_neet_score": "592",
        "closing_neet_score": "592",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "67620",
        "closing_air_rank": "67620",
        "opening_neet_score": "609",
        "closing_neet_score": "609",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "108",
    "institute_type": "Private",
    "institute_name": "PEOPLES COLLEGE OF MEDICAL SCIENCE BHOPAL",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "255994",
        "closing_air_rank": "272679",
        "opening_neet_score": "466",
        "closing_neet_score": "456",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "207920",
        "closing_air_rank": "218226",
        "opening_neet_score": "498",
        "closing_neet_score": "491",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "108",
    "institute_type": "Private",
    "institute_name": "PEOPLES COLLEGE OF MEDICAL SCIENCE BHOPAL",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "508890",
        "closing_air_rank": "601430",
        "opening_neet_score": "339",
        "closing_neet_score": "304",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "420943",
        "closing_air_rank": "431461",
        "opening_neet_score": "377",
        "closing_neet_score": "372",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "108",
    "institute_type": "Private",
    "institute_name": "PEOPLES COLLEGE OF MEDICAL SCIENCE BHOPAL",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "67411",
        "closing_air_rank": "86340",
        "opening_neet_score": "609",
        "closing_neet_score": "592",
        "total_allotted": "11",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "60848",
        "closing_air_rank": "67083",
        "opening_neet_score": "615",
        "closing_neet_score": "609",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "142",
    "institute_type": "Private",
    "institute_name": "RAM KRISHNA MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTRE BHOPAL",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "131187",
        "closing_air_rank": "134284",
        "opening_neet_score": "555",
        "closing_neet_score": "552",
        "total_allotted": "8",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "102879",
        "closing_air_rank": "125473",
        "opening_neet_score": "578",
        "closing_neet_score": "560",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "142",
    "institute_type": "Private",
    "institute_name": "RAM KRISHNA MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTRE BHOPAL",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "279597",
        "closing_air_rank": "333354",
        "opening_neet_score": "452",
        "closing_neet_score": "421",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "185031",
        "closing_air_rank": "295203",
        "opening_neet_score": "514",
        "closing_neet_score": "443",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "142",
    "institute_type": "Private",
    "institute_name": "RAM KRISHNA MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTRE BHOPAL",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "600564",
        "closing_air_rank": "667726",
        "opening_neet_score": "304",
        "closing_neet_score": "281",
        "total_allotted": "10",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "401671",
        "closing_air_rank": "531366",
        "opening_neet_score": "386",
        "closing_neet_score": "330",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "142",
    "institute_type": "Private",
    "institute_name": "RAM KRISHNA MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTRE BHOPAL",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "71517",
        "closing_air_rank": "122749",
        "opening_neet_score": "605",
        "closing_neet_score": "562",
        "total_allotted": "16",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "58541",
        "closing_air_rank": "98697",
        "opening_neet_score": "617",
        "closing_neet_score": "581",
        "total_allotted": "19",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "110",
    "institute_type": "Private",
    "institute_name": "RD GARDI MEDICAL COLLEGE UJJAIN",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "73623",
        "closing_air_rank": "73623",
        "opening_neet_score": "603",
        "closing_neet_score": "603",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "110",
    "institute_type": "Private",
    "institute_name": "RD GARDI MEDICAL COLLEGE UJJAIN",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "202574",
        "closing_air_rank": "217647",
        "opening_neet_score": "502",
        "closing_neet_score": "491",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "175743",
        "closing_air_rank": "179483",
        "opening_neet_score": "521",
        "closing_neet_score": "518",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "110",
    "institute_type": "Private",
    "institute_name": "RD GARDI MEDICAL COLLEGE UJJAIN",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "456132",
        "closing_air_rank": "508549",
        "opening_neet_score": "361",
        "closing_neet_score": "339",
        "total_allotted": "8",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "390313",
        "closing_air_rank": "397871",
        "opening_neet_score": "392",
        "closing_neet_score": "388",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "110",
    "institute_type": "Private",
    "institute_name": "RD GARDI MEDICAL COLLEGE UJJAIN",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "54157",
        "closing_air_rank": "66071",
        "opening_neet_score": "621",
        "closing_neet_score": "610",
        "total_allotted": "13",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "52336",
        "closing_air_rank": "58138",
        "opening_neet_score": "622",
        "closing_neet_score": "617",
        "total_allotted": "13",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "131",
    "institute_type": "Private",
    "institute_name": "RKDF MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTRE BHOPAL",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "132558",
        "closing_air_rank": "133920",
        "opening_neet_score": "554",
        "closing_neet_score": "553",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "121066",
        "closing_air_rank": "125048",
        "opening_neet_score": "563",
        "closing_neet_score": "560",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "131",
    "institute_type": "Private",
    "institute_name": "RKDF MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTRE BHOPAL",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "304367",
        "closing_air_rank": "339993",
        "opening_neet_score": "437",
        "closing_neet_score": "418",
        "total_allotted": "9",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "282202",
        "closing_air_rank": "329812",
        "opening_neet_score": "450",
        "closing_neet_score": "423",
        "total_allotted": "12",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "131",
    "institute_type": "Private",
    "institute_name": "RKDF MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTRE BHOPAL",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "537576",
        "closing_air_rank": "727403",
        "opening_neet_score": "328",
        "closing_neet_score": "263",
        "total_allotted": "10",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "480098",
        "closing_air_rank": "497141",
        "opening_neet_score": "351",
        "closing_neet_score": "344",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "131",
    "institute_type": "Private",
    "institute_name": "RKDF MEDICAL COLLEGE HOSPITAL AND RESEARCH CENTRE BHOPAL",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "86788",
        "closing_air_rank": "132063",
        "opening_neet_score": "592",
        "closing_neet_score": "554",
        "total_allotted": "17",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "80837",
        "closing_air_rank": "120166",
        "opening_neet_score": "597",
        "closing_neet_score": "564",
        "total_allotted": "17",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "146",
    "institute_type": "Private",
    "institute_name": "SCHOOL OF MEDICAL SCIENCE SRI SATYA SAI UNIVERSITY OF TECHNOLOGY AND MEDICAL SCIENCES SEHORE",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "137191",
        "closing_air_rank": "138166",
        "opening_neet_score": "550",
        "closing_neet_score": "550",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "131187",
        "closing_air_rank": "132430",
        "opening_neet_score": "555",
        "closing_neet_score": "554",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "146",
    "institute_type": "Private",
    "institute_name": "SCHOOL OF MEDICAL SCIENCE SRI SATYA SAI UNIVERSITY OF TECHNOLOGY AND MEDICAL SCIENCES SEHORE",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "334059",
        "closing_air_rank": "349333",
        "opening_neet_score": "421",
        "closing_neet_score": "413",
        "total_allotted": "10",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "248737",
        "closing_air_rank": "333281",
        "opening_neet_score": "471",
        "closing_neet_score": "421",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "146",
    "institute_type": "Private",
    "institute_name": "SCHOOL OF MEDICAL SCIENCE SRI SATYA SAI UNIVERSITY OF TECHNOLOGY AND MEDICAL SCIENCES SEHORE",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "551300",
        "closing_air_rank": "777076",
        "opening_neet_score": "322",
        "closing_neet_score": "248",
        "total_allotted": "17",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "472425",
        "closing_air_rank": "559740",
        "opening_neet_score": "354",
        "closing_neet_score": "319",
        "total_allotted": "7",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "146",
    "institute_type": "Private",
    "institute_name": "SCHOOL OF MEDICAL SCIENCE SRI SATYA SAI UNIVERSITY OF TECHNOLOGY AND MEDICAL SCIENCES SEHORE",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "105188",
        "closing_air_rank": "137053",
        "opening_neet_score": "576",
        "closing_neet_score": "550",
        "total_allotted": "32",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "106204",
        "closing_air_rank": "131048",
        "opening_neet_score": "575",
        "closing_neet_score": "555",
        "total_allotted": "19",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "109",
    "institute_type": "Private",
    "institute_name": "SRI AUROBINDO INSTITUTE OF MEDICAL SCIENCE INDORE",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "72093",
        "closing_air_rank": "72131",
        "opening_neet_score": "605",
        "closing_neet_score": "605",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "63020",
        "closing_air_rank": "63695",
        "opening_neet_score": "613",
        "closing_neet_score": "612",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "109",
    "institute_type": "Private",
    "institute_name": "SRI AUROBINDO INSTITUTE OF MEDICAL SCIENCE INDORE",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "240522",
        "closing_air_rank": "248737",
        "opening_neet_score": "476",
        "closing_neet_score": "471",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "181724",
        "closing_air_rank": "201775",
        "opening_neet_score": "516",
        "closing_neet_score": "502",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "109",
    "institute_type": "Private",
    "institute_name": "SRI AUROBINDO INSTITUTE OF MEDICAL SCIENCE INDORE",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "433667",
        "closing_air_rank": "463449",
        "opening_neet_score": "371",
        "closing_neet_score": "358",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "399679",
        "closing_air_rank": "420700",
        "opening_neet_score": "387",
        "closing_neet_score": "377",
        "total_allotted": "12",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "109",
    "institute_type": "Private",
    "institute_name": "SRI AUROBINDO INSTITUTE OF MEDICAL SCIENCE INDORE",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "54376",
        "closing_air_rank": "71873",
        "opening_neet_score": "621",
        "closing_neet_score": "605",
        "total_allotted": "20",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "53092",
        "closing_air_rank": "61821",
        "opening_neet_score": "622",
        "closing_neet_score": "614",
        "total_allotted": "28",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "115",
    "institute_type": "Private",
    "institute_name": "SUKH SAGAR MEDICAL COLLEGE AND HOSPITAL JABALPUR",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "134127",
        "closing_air_rank": "134899",
        "opening_neet_score": "553",
        "closing_neet_score": "552",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "129639",
        "closing_air_rank": "131665",
        "opening_neet_score": "556",
        "closing_neet_score": "555",
        "total_allotted": "5",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "115",
    "institute_type": "Private",
    "institute_name": "SUKH SAGAR MEDICAL COLLEGE AND HOSPITAL JABALPUR",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "222895",
        "closing_air_rank": "335535",
        "opening_neet_score": "488",
        "closing_neet_score": "420",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "296984",
        "closing_air_rank": "331949",
        "opening_neet_score": "441",
        "closing_neet_score": "422",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "115",
    "institute_type": "Private",
    "institute_name": "SUKH SAGAR MEDICAL COLLEGE AND HOSPITAL JABALPUR",
    "course": "MBBS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "591772",
        "closing_air_rank": "732141",
        "opening_neet_score": "307",
        "closing_neet_score": "261",
        "total_allotted": "11",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "474516",
        "closing_air_rank": "540831",
        "opening_neet_score": "353",
        "closing_neet_score": "326",
        "total_allotted": "11",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "115",
    "institute_type": "Private",
    "institute_name": "SUKH SAGAR MEDICAL COLLEGE AND HOSPITAL JABALPUR",
    "course": "MBBS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "86878",
        "closing_air_rank": "133990",
        "opening_neet_score": "591",
        "closing_neet_score": "553",
        "total_allotted": "19",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "73623",
        "closing_air_rank": "129268",
        "opening_neet_score": "603",
        "closing_neet_score": "556",
        "total_allotted": "33",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "124",
    "institute_type": "Private",
    "institute_name": "BHABHA COLLEGE OF DENTAL SCIENCES BHOPAL",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1186362",
        "closing_air_rank": "1390610",
        "opening_neet_score": "158",
        "closing_neet_score": "127",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "1267272",
        "closing_air_rank": "1310886",
        "opening_neet_score": "145",
        "closing_neet_score": "139",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "124",
    "institute_type": "Private",
    "institute_name": "BHABHA COLLEGE OF DENTAL SCIENCES BHOPAL",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "509700",
        "closing_air_rank": "1119367",
        "opening_neet_score": "339",
        "closing_neet_score": "170",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "223854",
        "closing_air_rank": "1089830",
        "opening_neet_score": "487",
        "closing_neet_score": "175",
        "total_allotted": "12",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "122",
    "institute_type": "Private",
    "institute_name": "COLLEGE OF DENTAL SCIENCES AND HOSPITAL RAU INDORE",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "570388",
        "closing_air_rank": "951681",
        "opening_neet_score": "315",
        "closing_neet_score": "204",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "411561",
        "closing_air_rank": "632901",
        "opening_neet_score": "382",
        "closing_neet_score": "293",
        "total_allotted": "7",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "122",
    "institute_type": "Private",
    "institute_name": "COLLEGE OF DENTAL SCIENCES AND HOSPITAL RAU INDORE",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1178720",
        "closing_air_rank": "1377981",
        "opening_neet_score": "159",
        "closing_neet_score": "129",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "722756",
        "closing_air_rank": "950551",
        "opening_neet_score": "264",
        "closing_neet_score": "204",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "122",
    "institute_type": "Private",
    "institute_name": "COLLEGE OF DENTAL SCIENCES AND HOSPITAL RAU INDORE",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "259619",
        "closing_air_rank": "365741",
        "opening_neet_score": "464",
        "closing_neet_score": "404",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "143874",
        "closing_air_rank": "393324",
        "opening_neet_score": "545",
        "closing_neet_score": "390",
        "total_allotted": "27",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "129",
    "institute_type": "Private",
    "institute_name": "GURU GOVIND SINGH COLLEGE OF DENTAL SCIENCE AND RESEARCH CENTRE BURHANPUR",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1251479",
        "closing_air_rank": "1346241",
        "opening_neet_score": "147",
        "closing_neet_score": "134",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "129",
    "institute_type": "Private",
    "institute_name": "GURU GOVIND SINGH COLLEGE OF DENTAL SCIENCE AND RESEARCH CENTRE BURHANPUR",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1263135",
        "closing_air_rank": "1263135",
        "opening_neet_score": "145",
        "closing_neet_score": "145",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "129",
    "institute_type": "Private",
    "institute_name": "GURU GOVIND SINGH COLLEGE OF DENTAL SCIENCE AND RESEARCH CENTRE BURHANPUR",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "812828",
        "closing_air_rank": "1032966",
        "opening_neet_score": "239",
        "closing_neet_score": "186",
        "total_allotted": "4",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "597283",
        "closing_air_rank": "1163002",
        "opening_neet_score": "305",
        "closing_neet_score": "162",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "127",
    "institute_type": "Private",
    "institute_name": "HITKARINI DENTAL COLLEGE AND HOSPITAL JABALPUR",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "870856",
        "closing_air_rank": "1115516",
        "opening_neet_score": "223",
        "closing_neet_score": "170",
        "total_allotted": "9",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "674569",
        "closing_air_rank": "817481",
        "opening_neet_score": "279",
        "closing_neet_score": "237",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "127",
    "institute_type": "Private",
    "institute_name": "HITKARINI DENTAL COLLEGE AND HOSPITAL JABALPUR",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1024008",
        "closing_air_rank": "1161124",
        "opening_neet_score": "188",
        "closing_neet_score": "162",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "674415",
        "closing_air_rank": "956542",
        "opening_neet_score": "279",
        "closing_neet_score": "203",
        "total_allotted": "7",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "127",
    "institute_type": "Private",
    "institute_name": "HITKARINI DENTAL COLLEGE AND HOSPITAL JABALPUR",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "523528",
        "closing_air_rank": "787776",
        "opening_neet_score": "333",
        "closing_neet_score": "245",
        "total_allotted": "12",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "149975",
        "closing_air_rank": "621987",
        "opening_neet_score": "540",
        "closing_neet_score": "297",
        "total_allotted": "13",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "117",
    "institute_type": "Private",
    "institute_name": "INDEX INSTITUTE OF DENTAL SCIENCES INDORE",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "618006",
        "closing_air_rank": "789652",
        "opening_neet_score": "298",
        "closing_neet_score": "245",
        "total_allotted": "8",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "586912",
        "closing_air_rank": "723080",
        "opening_neet_score": "309",
        "closing_neet_score": "264",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "117",
    "institute_type": "Private",
    "institute_name": "INDEX INSTITUTE OF DENTAL SCIENCES INDORE",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1064792",
        "closing_air_rank": "1363806",
        "opening_neet_score": "180",
        "closing_neet_score": "131",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "600353",
        "closing_air_rank": "825500",
        "opening_neet_score": "304",
        "closing_neet_score": "235",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "117",
    "institute_type": "Private",
    "institute_name": "INDEX INSTITUTE OF DENTAL SCIENCES INDORE",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "213149",
        "closing_air_rank": "607187",
        "opening_neet_score": "495",
        "closing_neet_score": "302",
        "total_allotted": "14",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "144560",
        "closing_air_rank": "586825",
        "opening_neet_score": "545",
        "closing_neet_score": "309",
        "total_allotted": "47",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "126",
    "institute_type": "Private",
    "institute_name": "MAHARANA PRATAP COLLEGE OF DENTISTRY AND RESEARCH CENTER GWALIOR",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1263851",
        "closing_air_rank": "1263851",
        "opening_neet_score": "145",
        "closing_neet_score": "145",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "1187206",
        "closing_air_rank": "1327400",
        "opening_neet_score": "158",
        "closing_neet_score": "136",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "126",
    "institute_type": "Private",
    "institute_name": "MAHARANA PRATAP COLLEGE OF DENTISTRY AND RESEARCH CENTER GWALIOR",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1226231",
        "closing_air_rank": "1226231",
        "opening_neet_score": "151",
        "closing_neet_score": "151",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "1228168",
        "closing_air_rank": "1260750",
        "opening_neet_score": "151",
        "closing_neet_score": "146",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "126",
    "institute_type": "Private",
    "institute_name": "MAHARANA PRATAP COLLEGE OF DENTISTRY AND RESEARCH CENTER GWALIOR",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "224497",
        "closing_air_rank": "1086709",
        "opening_neet_score": "487",
        "closing_neet_score": "176",
        "total_allotted": "6",
        "domicile_status": "N"
      },
      "round2": {
        "opening_air_rank": "372338",
        "closing_air_rank": "1151435",
        "opening_neet_score": "401",
        "closing_neet_score": "164",
        "total_allotted": "24",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "125",
    "institute_type": "Private",
    "institute_name": "MANSAROVAR DENTAL COLLEGE BHOPAL",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "851127",
        "closing_air_rank": "1382828",
        "opening_neet_score": "228",
        "closing_neet_score": "128",
        "total_allotted": "22",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "1014776",
        "closing_air_rank": "1366231",
        "opening_neet_score": "190",
        "closing_neet_score": "130",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "125",
    "institute_type": "Private",
    "institute_name": "MANSAROVAR DENTAL COLLEGE BHOPAL",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "480563",
        "closing_air_rank": "840710",
        "opening_neet_score": "351",
        "closing_neet_score": "231",
        "total_allotted": "21",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "177225",
        "closing_air_rank": "1010342",
        "opening_neet_score": "520",
        "closing_neet_score": "191",
        "total_allotted": "36",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "118",
    "institute_type": "Private",
    "institute_name": "MODERN DENTAL COLLEGE AND RESEARCH CENTRE INDORE",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "660493",
        "closing_air_rank": "1340543",
        "opening_neet_score": "284",
        "closing_neet_score": "134",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "686346",
        "closing_air_rank": "907980",
        "opening_neet_score": "275",
        "closing_neet_score": "214",
        "total_allotted": "10",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "118",
    "institute_type": "Private",
    "institute_name": "MODERN DENTAL COLLEGE AND RESEARCH CENTRE INDORE",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "452676",
        "closing_air_rank": "632901",
        "opening_neet_score": "363",
        "closing_neet_score": "293",
        "total_allotted": "5",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "213538",
        "closing_air_rank": "683414",
        "opening_neet_score": "494",
        "closing_neet_score": "276",
        "total_allotted": "42",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "120",
    "institute_type": "Private",
    "institute_name": "PEOPLES COLLEGE OF DENTAL SCIENCES AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "475010",
        "closing_air_rank": "485362",
        "opening_neet_score": "353",
        "closing_neet_score": "349",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "336783",
        "closing_air_rank": "428354",
        "opening_neet_score": "420",
        "closing_neet_score": "374",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "120",
    "institute_type": "Private",
    "institute_name": "PEOPLES COLLEGE OF DENTAL SCIENCES AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "527041",
        "closing_air_rank": "1058967",
        "opening_neet_score": "332",
        "closing_neet_score": "181",
        "total_allotted": "7",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "357983",
        "closing_air_rank": "572828",
        "opening_neet_score": "408",
        "closing_neet_score": "314",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "120",
    "institute_type": "Private",
    "institute_name": "PEOPLES COLLEGE OF DENTAL SCIENCES AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "177225",
        "closing_air_rank": "396132",
        "opening_neet_score": "520",
        "closing_neet_score": "389",
        "total_allotted": "15",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "107358",
        "closing_air_rank": "330339",
        "opening_neet_score": "574",
        "closing_neet_score": "423",
        "total_allotted": "15",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "130",
    "institute_type": "Private",
    "institute_name": "PEOPLES DENTAL ACADAMY BHOPAL",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "635007",
        "closing_air_rank": "770897",
        "opening_neet_score": "292",
        "closing_neet_score": "250",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "633268",
        "closing_air_rank": "723412",
        "opening_neet_score": "293",
        "closing_neet_score": "264",
        "total_allotted": "10",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "130",
    "institute_type": "Private",
    "institute_name": "PEOPLES DENTAL ACADAMY BHOPAL",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "556941",
        "closing_air_rank": "1366453",
        "opening_neet_score": "320",
        "closing_neet_score": "130",
        "total_allotted": "10",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "626473",
        "closing_air_rank": "830009",
        "opening_neet_score": "295",
        "closing_neet_score": "234",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "130",
    "institute_type": "Private",
    "institute_name": "PEOPLES DENTAL ACADAMY BHOPAL",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "810149",
        "closing_air_rank": "902461",
        "opening_neet_score": "239",
        "closing_neet_score": "215",
        "total_allotted": "2",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "638272",
        "closing_air_rank": "1306126",
        "opening_neet_score": "291",
        "closing_neet_score": "139",
        "total_allotted": "13",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "130",
    "institute_type": "Private",
    "institute_name": "PEOPLES DENTAL ACADAMY BHOPAL",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "281523",
        "closing_air_rank": "489670",
        "opening_neet_score": "451",
        "closing_neet_score": "347",
        "total_allotted": "9",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "85685",
        "closing_air_rank": "611652",
        "opening_neet_score": "593",
        "closing_neet_score": "300",
        "total_allotted": "50",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "123",
    "institute_type": "Private",
    "institute_name": "RISHIRAJ COLLEGE OF DENTAL SCIENCES AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "771427",
        "closing_air_rank": "1181640",
        "opening_neet_score": "250",
        "closing_neet_score": "159",
        "total_allotted": "19",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "890661",
        "closing_air_rank": "1054191",
        "opening_neet_score": "218",
        "closing_neet_score": "182",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "123",
    "institute_type": "Private",
    "institute_name": "RISHIRAJ COLLEGE OF DENTAL SCIENCES AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1195708",
        "closing_air_rank": "1353239",
        "opening_neet_score": "156",
        "closing_neet_score": "132",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "913785",
        "closing_air_rank": "1193837",
        "opening_neet_score": "213",
        "closing_neet_score": "157",
        "total_allotted": "13",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "123",
    "institute_type": "Private",
    "institute_name": "RISHIRAJ COLLEGE OF DENTAL SCIENCES AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "415715",
        "closing_air_rank": "621875",
        "opening_neet_score": "380",
        "closing_neet_score": "297",
        "total_allotted": "10",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "191671",
        "closing_air_rank": "862902",
        "opening_neet_score": "509",
        "closing_neet_score": "225",
        "total_allotted": "35",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "119",
    "institute_type": "Private",
    "institute_name": "RKDF DENTAL COLLEGE AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1198106",
        "closing_air_rank": "1359551",
        "opening_neet_score": "156",
        "closing_neet_score": "131",
        "total_allotted": "3",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "1240949",
        "closing_air_rank": "1340169",
        "opening_neet_score": "149",
        "closing_neet_score": "135",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "119",
    "institute_type": "Private",
    "institute_name": "RKDF DENTAL COLLEGE AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "1215707",
        "closing_air_rank": "1215707",
        "opening_neet_score": "153",
        "closing_neet_score": "153",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "1332753",
        "closing_air_rank": "1376946",
        "opening_neet_score": "135",
        "closing_neet_score": "129",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "119",
    "institute_type": "Private",
    "institute_name": "RKDF DENTAL COLLEGE AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "240054",
        "closing_air_rank": "1109808",
        "opening_neet_score": "477",
        "closing_neet_score": "172",
        "total_allotted": "23",
        "domicile_status": "N"
      },
      "round2": {
        "opening_air_rank": "207916",
        "closing_air_rank": "1155772",
        "opening_neet_score": "498",
        "closing_neet_score": "163",
        "total_allotted": "31",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "121",
    "institute_type": "Private",
    "institute_name": "SRI AUROBINDO COLLEGE OF DENTISTRY INDORE",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "216208",
        "closing_air_rank": "216208",
        "opening_neet_score": "492",
        "closing_neet_score": "492",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "209517",
        "closing_air_rank": "256020",
        "opening_neet_score": "497",
        "closing_neet_score": "466",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "121",
    "institute_type": "Private",
    "institute_name": "SRI AUROBINDO COLLEGE OF DENTISTRY INDORE",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "395522",
        "closing_air_rank": "395522",
        "opening_neet_score": "389",
        "closing_neet_score": "389",
        "total_allotted": "1",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "310091",
        "closing_air_rank": "456194",
        "opening_neet_score": "434",
        "closing_neet_score": "361",
        "total_allotted": "11",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "121",
    "institute_type": "Private",
    "institute_name": "SRI AUROBINDO COLLEGE OF DENTISTRY INDORE",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "680269",
        "closing_air_rank": "1202200",
        "opening_neet_score": "277",
        "closing_neet_score": "155",
        "total_allotted": "6",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "435896",
        "closing_air_rank": "732201",
        "opening_neet_score": "370",
        "closing_neet_score": "261",
        "total_allotted": "10",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "121",
    "institute_type": "Private",
    "institute_name": "SRI AUROBINDO COLLEGE OF DENTISTRY INDORE",
    "course": "BDS",
    "category": "UR/X/OP",
    "rounds": {
      "round1": {
        "opening_air_rank": "103432",
        "closing_air_rank": "196338",
        "opening_neet_score": "577",
        "closing_neet_score": "506",
        "total_allotted": "11",
        "domicile_status": "Y"
      },
      "round2": {
        "opening_air_rank": "76580",
        "closing_air_rank": "197153",
        "opening_neet_score": "600",
        "closing_neet_score": "505",
        "total_allotted": "25",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "102",
    "institute_type": "GOVT",
    "institute_name": "GAJRA RAJA MEDICAL COLLEGE GWALIOR",
    "course": "MBBS",
    "category": "OBC/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "24843",
        "closing_air_rank": "26957",
        "opening_neet_score": "652",
        "closing_neet_score": "650",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "144",
    "institute_type": "GOVT",
    "institute_name": "GOVERNMENT MEDICAL COLLEGE SEONI",
    "course": "MBBS",
    "category": "SC/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "168765",
        "closing_air_rank": "175732",
        "opening_neet_score": "526",
        "closing_neet_score": "521",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "124",
    "institute_type": "Private",
    "institute_name": "BHABHA COLLEGE OF DENTAL SCIENCES BHOPAL",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "1249232",
        "closing_air_rank": "1380092",
        "opening_neet_score": "148",
        "closing_neet_score": "129",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "122",
    "institute_type": "Private",
    "institute_name": "COLLEGE OF DENTAL SCIENCES AND HOSPITAL RAU INDORE",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "396087",
        "closing_air_rank": "477667",
        "opening_neet_score": "389",
        "closing_neet_score": "352",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "127",
    "institute_type": "Private",
    "institute_name": "HITKARINI DENTAL COLLEGE AND HOSPITAL JABALPUR",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "1340397",
        "closing_air_rank": "1360235",
        "opening_neet_score": "134",
        "closing_neet_score": "131",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "117",
    "institute_type": "Private",
    "institute_name": "INDEX INSTITUTE OF DENTAL SCIENCES INDORE",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "802144",
        "closing_air_rank": "1257393",
        "opening_neet_score": "241",
        "closing_neet_score": "146",
        "total_allotted": "11",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "125",
    "institute_type": "Private",
    "institute_name": "MANSAROVAR DENTAL COLLEGE BHOPAL",
    "course": "BDS",
    "category": "SC/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "1045574",
        "closing_air_rank": "1376998",
        "opening_neet_score": "184",
        "closing_neet_score": "129",
        "total_allotted": "6",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "125",
    "institute_type": "Private",
    "institute_name": "MANSAROVAR DENTAL COLLEGE BHOPAL",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "1202200",
        "closing_air_rank": "1331386",
        "opening_neet_score": "155",
        "closing_neet_score": "135",
        "total_allotted": "3",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "118",
    "institute_type": "Private",
    "institute_name": "MODERN DENTAL COLLEGE AND RESEARCH CENTRE INDORE",
    "course": "BDS",
    "category": "OBC/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "690523",
        "closing_air_rank": "763761",
        "opening_neet_score": "274",
        "closing_neet_score": "252",
        "total_allotted": "8",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "118",
    "institute_type": "Private",
    "institute_name": "MODERN DENTAL COLLEGE AND RESEARCH CENTRE INDORE",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "739166",
        "closing_air_rank": "804159",
        "opening_neet_score": "259",
        "closing_neet_score": "241",
        "total_allotted": "4",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "120",
    "institute_type": "Private",
    "institute_name": "PEOPLES COLLEGE OF DENTAL SCIENCES AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "680269",
        "closing_air_rank": "934536",
        "opening_neet_score": "277",
        "closing_neet_score": "208",
        "total_allotted": "9",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "123",
    "institute_type": "Private",
    "institute_name": "RISHIRAJ COLLEGE OF DENTAL SCIENCES AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "1347062",
        "closing_air_rank": "1347163",
        "opening_neet_score": "133",
        "closing_neet_score": "133",
        "total_allotted": "2",
        "domicile_status": "Y"
      }
    }
  },
  {
    "institute_code": "119",
    "institute_type": "Private",
    "institute_name": "RKDF DENTAL COLLEGE AND RESEARCH CENTRE BHOPAL",
    "course": "BDS",
    "category": "ST/X/OP",
    "rounds": {
      "round2": {
        "opening_air_rank": "1366783",
        "closing_air_rank": "1366783",
        "opening_neet_score": "130",
        "closing_neet_score": "130",
        "total_allotted": "1",
        "domicile_status": "Y"
      }
    }
  }
]

// Category mapping - converting from JSON format to user-friendly format
const categoryMapping = {
  "UR/X/OP": "General Category",
  "EWS/X/OP": "Economically Weaker Section (EWS)",
  "OBC/X/OP": "Other Backward Classes (OBC)",
  "SC/X/OP": "Scheduled Caste (SC)",
  "ST/X/OP": "Scheduled Tribe (ST)",
}

// Reverse mapping for user selection to JSON format
const categoryReverseMapping = {
  GENERAL: "UR/X/OP",
  EWS: "EWS/X/OP",
  OBC: "OBC/X/OP",
  SC: "SC/X/OP",
  ST: "ST/X/OP",
}

export default function CollegePredictor() {
  const [rank, setRank] = useState("")
  const [category, setCategory] = useState("")
  const [predictions, setPredictions] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const whatsappLink =
    "https://wa.me/+919691942247?text=Hi%20Yogesh%20Bhaiya,%20I%20used%20the%20college%20predictor%20and%20would%20like%20personalized%20counselling."

  const predictColleges = () => {
    if (!rank || !category) return

    setIsLoading(true)
    setHasSearched(true)

    setTimeout(() => {
      const userRank = Number.parseInt(rank)
      const results = []
      const jsonCategory = categoryReverseMapping[category]

      console.log(`Searching for rank: ${userRank}, category: ${jsonCategory}`)

      // Filter data for the selected category
      const categoryData = collegeJsonData.filter((entry) => entry.category === jsonCategory)

      categoryData.forEach((entry) => {
        const rounds = ["round1", "round2"]
        const roundResults = []

        // Check all rounds for this college
        rounds.forEach((roundName) => {
          const roundData = entry.rounds[roundName]
          if (!roundData) return

          const closingRank = Number.parseInt(roundData.closing_air_rank)

          // Check if user can get admission in this round
          if (userRank <= closingRank) {
            const rankDifference = closingRank - userRank
            const percentageBetter = (rankDifference / closingRank) * 100

            let probability
            if (percentageBetter >= 30) {
              probability = "High"
            } else if (percentageBetter >= 10) {
              probability = "Medium"
            } else {
              probability = "Low"
            }

            roundResults.push({
              roundName: roundName === "round1" ? "Round 1" : "Round 2",
              roundData,
              probability,
            })
          }
        })

        // If user can get admission in any round, add to results
        if (roundResults.length > 0) {
          const locationMatch = entry.institute_name.match(/\b(\w+)$/)
          const location = locationMatch ? locationMatch[1] : "MP"

          results.push({
            collegeName: entry.institute_name,
            instituteCode: entry.institute_code,
            instituteType: entry.institute_type,
            course: entry.course,
            location,
            rounds: roundResults, // Store all available rounds
            // Use best round's closing rank for sorting (lowest closing rank = better college)
            bestClosingRank: Math.min(...roundResults.map((r) => Number.parseInt(r.roundData.closing_air_rank))),
          })

          console.log(`Added: ${entry.institute_name} (${entry.course}) with ${roundResults.length} round(s) available`)
        }
      })

      console.log(`Total results found: ${results.length}`)

      // Sort by best closing rank (best colleges first)
      results.sort((a, b) => a.bestClosingRank - b.bestClosingRank)

      setPredictions(results)
      setIsLoading(false)
    }, 1000)
  }

  const getProbabilityColor = (probability) => {
    switch (probability) {
      case "High":
        return "bg-green-100 text-green-800 border-green-200"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Low":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getTrendIcon = (trend) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-red-500" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-green-500" />
      case "stable":
        return <Minus className="h-4 w-4 text-gray-500" />
      default:
        return null
    }
  }

  const generatePDF = () => {
    // Calculate total rounds for statistics
    const totalRounds = predictions.reduce((acc, pred) => acc + pred.rounds.length, 0)
    const highProbabilityRounds = predictions.reduce(
      (acc, pred) => acc + pred.rounds.filter((r) => r.probability === "High").length,
      0,
    )
    const round1Options = predictions.reduce(
      (acc, pred) => acc + pred.rounds.filter((r) => r.roundName === "Round 1").length,
      0,
    )

    const pdfContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>NEET College Predictions Report - ${rank}</title>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body { 
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          line-height: 1.6;
          color: #1f2937;
          background: white;
          font-size: 14px;
        }
        
        .container {
          max-width: 210mm;
          margin: 0 auto;
          background: white;
          min-height: 297mm;
        }
        
        .header { 
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
          color: white;
          padding: 40px 30px;
          text-align: center;
        }
        
        .header h1 { 
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 10px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        
        .header .subtitle {
          font-size: 18px;
          opacity: 0.95;
          margin-bottom: 15px;
        }
        
        .header .website {
          font-size: 16px;
          background: rgba(255,255,255,0.2);
          padding: 8px 20px;
          border-radius: 20px;
          display: inline-block;
        }
        
        .content {
          padding: 30px;
        }
        
        .user-info { 
          background: #f8fafc;
          padding: 25px;
          margin-bottom: 30px;
          border-radius: 12px;
          border-left: 5px solid #4f46e5;
          page-break-inside: avoid;
        }
        
        .user-info h3 {
          color: #1e293b;
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 20px;
        }
        
        .user-info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 20px;
        }
        
        .user-info-item {
          background: white;
          padding: 15px 20px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .user-info-item strong {
          color: #4f46e5;
          font-weight: 600;
          display: block;
          font-size: 12px;
          margin-bottom: 5px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .user-info-item span {
          font-size: 16px;
          font-weight: 500;
          color: #1f2937;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-top: 20px;
        }
        
        .stat-card {
          background: white;
          padding: 15px;
          border-radius: 8px;
          text-align: center;
          border: 1px solid #e2e8f0;
        }
        
        .stat-number {
          font-size: 24px;
          font-weight: 700;
          color: #4f46e5;
          display: block;
          line-height: 1;
        }
        
        .stat-label {
          font-size: 12px;
          color: #6b7280;
          margin-top: 5px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .section-title {
          font-size: 24px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 25px;
          text-align: center;
          position: relative;
          padding-bottom: 15px;
        }
        
        .section-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 4px;
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
          border-radius: 2px;
        }
        
        .college-card { 
          background: white;
          border: 1px solid #e5e7eb;
          margin-bottom: 20px;
          padding: 25px;
          border-radius: 12px;
          position: relative;
          page-break-inside: avoid;
          break-inside: avoid;
        }
        
        .college-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 5px;
          height: 100%;
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
          border-radius: 12px 0 0 12px;
        }
        
        .college-rank {
          position: absolute;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
          color: white;
          width: 35px;
          height: 35px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 16px;
        }
        
        .college-name { 
          font-size: 18px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 15px;
          margin-right: 50px;
          line-height: 1.4;
        }
        
        .college-details { 
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-bottom: 15px;
          font-size: 14px;
        }
        
        .detail-item {
          color: #6b7280;
          font-weight: 500;
        }
        
        .detail-icon {
          color: #4f46e5;
          margin-right: 8px;
        }
        
        .course-badge {
          background: #f3e8ff;
          color: #7c3aed;
          padding: 8px 15px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 14px;
          display: inline-block;
          border: 1px solid #c4b5fd;
          margin-bottom: 20px;
        }
        
        .rounds-section {
          margin-top: 20px;
        }
        
        .rounds-title {
          font-size: 16px;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 15px;
        }
        
        .round-item {
          background: #f8fafc;
          padding: 20px;
          margin-bottom: 15px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .round-header {
          display: flex;
          gap: 10px;
          margin-bottom: 15px;
          flex-wrap: wrap;
        }
        
        .round-badge {
          background: #dbeafe;
          color: #1e40af;
          padding: 6px 12px;
          border-radius: 15px;
          font-weight: 600;
          font-size: 12px;
          border: 1px solid #3b82f6;
        }
        
        .probability-high { 
          background: #dcfce7;
          color: #166534;
          padding: 6px 12px;
          border-radius: 15px;
          font-weight: 600;
          font-size: 12px;
          border: 1px solid #22c55e;
        }
        
        .probability-medium { 
          background: #fef3c7;
          color: #92400e;
          padding: 6px 12px;
          border-radius: 15px;
          font-weight: 600;
          font-size: 12px;
          border: 1px solid #f59e0b;
        }
        
        .probability-low { 
          background: #fee2e2;
          color: #991b1b;
          padding: 6px 12px;
          border-radius: 15px;
          font-weight: 600;
          font-size: 12px;
          border: 1px solid #ef4444;
        }
        
        .cutoff-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 10px;
          font-size: 12px;
        }
        
        .cutoff-item {
          background: white;
          padding: 12px 8px;
          border-radius: 6px;
          text-align: center;
          border: 1px solid #e2e8f0;
        }
        
        .cutoff-label {
          font-size: 10px;
          color: #6b7280;
          margin-bottom: 4px;
          text-transform: uppercase;
          letter-spacing: 0.3px;
          font-weight: 500;
        }
        
        .cutoff-value {
          font-weight: 700;
          color: #1f2937;
          font-size: 13px;
        }
        
        .your-rank {
          background: #eff6ff !important;
          border-color: #3b82f6 !important;
        }
        
        .your-rank .cutoff-value {
          color: #1e40af !important;
        }
        
        .notes-section {
          margin-top: 40px;
          padding: 25px;
          background: #eff6ff;
          border-radius: 12px;
          border: 1px solid #3b82f6;
          page-break-inside: avoid;
        }
        
        .notes-section h3 {
          color: #1e40af;
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 15px;
        }
        
        .notes-section ul {
          list-style: none;
          padding: 0;
        }
        
        .notes-section li {
          margin-bottom: 8px;
          padding-left: 20px;
          position: relative;
          color: #1e40af;
          font-size: 14px;
          line-height: 1.5;
        }
        
        .notes-section li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #22c55e;
          font-weight: bold;
          font-size: 16px;
        }
        
        .footer {
          text-align: center;
          margin-top: 30px;
          padding: 25px;
          background: #f8fafc;
          border-radius: 12px;
          color: #64748b;
          font-size: 14px;
          border-top: 4px solid #4f46e5;
          page-break-inside: avoid;
        }
        
        .footer strong {
          color: #1e293b;
          font-size: 16px;
        }
        
        .footer .website-link {
          color: #4f46e5;
          font-weight: 600;
          text-decoration: none;
        }
        
        /* Print specific styles */
        @media print {
          body { 
            background: white !important; 
            font-size: 12px !important;
          }
          .container { 
            box-shadow: none !important;
            max-width: none !important;
            margin: 0 !important;
          }
          .college-card, .notes-section, .footer {
            page-break-inside: avoid;
            break-inside: avoid;
          }
        }
        
        /* Mobile responsive */
        @media (max-width: 768px) {
          .user-info-grid, .college-details, .stats-grid {
            grid-template-columns: 1fr;
          }
          .cutoff-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .round-header {
            flex-direction: column;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎓 NEET College Predictions</h1>
          <p class="subtitle">Comprehensive Round-wise Analysis Report by Yogesh Bhaiya</p>
          <div class="website">🌐 yogeshbhaiya.in</div>
        </div>
        
        <div class="content">
          <div class="user-info">
            <h3>📋 Your Profile Summary</h3>
            <div class="user-info-grid">
              <div class="user-info-item">
                <strong>NEET Rank</strong>
                <span>${Number.parseInt(rank).toLocaleString()}</span>
              </div>
              <div class="user-info-item">
                <strong>Category</strong>
                <span>${categoryMapping[categoryReverseMapping[category]]}</span>
              </div>
              <div class="user-info-item">
                <strong>Report Date</strong>
                <span>${new Date().toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}</span>
              </div>
              <div class="user-info-item">
                <strong>Data Source</strong>
                <span>NEET counselling Rounds Data</span>
              </div>
            </div>
            
            <div class="stats-grid">
              <div class="stat-card">
                <span class="stat-number">${predictions.length}</span>
                <div class="stat-label">Eligible Colleges</div>
              </div>
              <div class="stat-card">
                <span class="stat-number">${highProbabilityRounds}</span>
                <div class="stat-label">High Probability Rounds</div>
              </div>
              <div class="stat-card">
                <span class="stat-number">${round1Options}</span>
                <div class="stat-label">Round 1 Options</div>
              </div>
            </div>
          </div>

          <h2 class="section-title">🏥 Your College Predictions</h2>
        
          ${predictions
            .map(
              (result, index) => `
            <div class="college-card">
              <div class="college-rank">${index + 1}</div>
              <div class="college-name">${result.collegeName}</div>
              <div class="college-details">
                <div class="detail-item"><span class="detail-icon">📍</span>${result.location}</div>
                <div class="detail-item"><span class="detail-icon">🏛️</span>${result.instituteType}</div>
                <div class="detail-item"><span class="detail-icon">🔢</span>Code: ${result.instituteCode}</div>
              </div>
              <div class="course-badge">${result.course}</div>
            
              <div class="rounds-section">
                <div class="rounds-title">📊 Admission Rounds Analysis</div>
                ${result.rounds
                  .map(
                    (round) => `
                  <div class="round-item">
                    <div class="round-header">
                      <span class="round-badge">${round.roundName}</span>
                      <span class="probability-${round.probability.toLowerCase()}">${round.probability} Admission Chance</span>
                    </div>
                    <div class="cutoff-grid">
                      <div class="cutoff-item">
                        <div class="cutoff-label">Opening Rank</div>
                        <div class="cutoff-value">${Number.parseInt(round.roundData.opening_air_rank).toLocaleString()}</div>
                      </div>
                      <div class="cutoff-item">
                        <div class="cutoff-label">Closing Rank</div>
                        <div class="cutoff-value">${Number.parseInt(round.roundData.closing_air_rank).toLocaleString()}</div>
                      </div>
                      <div class="cutoff-item your-rank">
                        <div class="cutoff-label">Your Rank</div>
                        <div class="cutoff-value">${Number.parseInt(rank).toLocaleString()}</div>
                      </div>
                    </div>
                  </div>
                `,
                  )
                  .join("")}
              </div>
            </div>
          `,
            )
            .join("")}
        
          <div class="notes-section">
            <h3>💡 Important Guidelines</h3>
            <ul>
              <li>These predictions are based on previous year NEET counselling rounds data</li>
              <li>Round 1 admissions are generally more stable and preferred</li>
              <li>Different rounds may have different admission chances for the same college</li>
              <li>Actual cutoffs may vary based on seat availability and competition</li>
              <li>Always verify information with official counselling authorities</li>
              <li>Consider multiple backup options across different rounds</li>
              <li>High probability rounds should be your primary targets</li>
              <li>Contact Yogesh Bhaiya for personalized counselling and documentation help</li>
            </ul>
          </div>
        
          <div class="footer">
            <strong>Generated by Yogesh Bhaiya NEET counselling</strong><br><br>
            🌐 Website: <a href="https://yogeshbhaiya.in" class="website-link">yogeshbhaiya.in</a><br>
            📱 WhatsApp: +91 9691942247 | 📧 kushwahyogesh937@gmail.com<br><br>
            <em>Your trusted partner in NEET counselling journey</em>
          </div>
        </div>
      </div>
    </body>
    </html>
  `

    // Create blob and download
    const blob = new Blob([pdfContent], { type: "text/html;charset=utf-8" })
    const url = URL.createObjectURL(blob)

    // Create download link
    const link = document.createElement("a")
    link.href = url
    link.download = `NEET_College_Predictions_Rank_${rank}_${category}_${new Date().toISOString().split("T")[0]}.html`
    link.style.display = "none"

    // Add to DOM, click, and remove
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    // Clean up blob URL
    setTimeout(() => {
      URL.revokeObjectURL(url)
    }, 100)

    // Also open in new window for mobile devices
    const newWindow = window.open("", "_blank")
    if (newWindow) {
      newWindow.document.write(pdfContent)
      newWindow.document.close()

      // For mobile devices, show instructions
      if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        setTimeout(() => {
          alert(
            '📱 Mobile Instructions:\n\n1. The report opened in a new tab\n2. Tap the menu (⋮) in your browser\n3. Select "Print" or "Save as PDF"\n4. Choose "Save as PDF" to download\n\nFor best results, use landscape orientation!',
          )
        }, 1000)
      } else {
        // For desktop, show print dialog after a delay
        setTimeout(() => {
          newWindow.print()
        }, 1500)
      }
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Input Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Enter Your Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="rank">NEET Rank</Label>
              <Input
                id="rank"
                type="number"
                placeholder="Enter your NEET rank"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GENERAL">General Category</SelectItem>
                  <SelectItem value="EWS">Economically Weaker Section (EWS)</SelectItem>
                  <SelectItem value="OBC">Other Backward Classes (OBC)</SelectItem>
                  <SelectItem value="SC">Scheduled Caste (SC)</SelectItem>
                  <SelectItem value="ST">Scheduled Tribe (ST)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={predictColleges} disabled={!rank || !category || isLoading} className="w-full">
                {isLoading ? "Predicting..." : "Predict Colleges"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      {hasSearched && (
        <div className="space-y-6">
          {isLoading ? (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-slate-600">Analyzing your rank and predicting colleges...</p>
              </CardContent>
            </Card>
          ) : predictions.length > 0 ? (
            <>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Your College Predictions</h3>
                <p className="text-slate-600">
                  Based on your rank <strong>{Number.parseInt(rank).toLocaleString()}</strong> in{" "}
                  <strong>{categoryMapping[categoryReverseMapping[category]]}</strong> category
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-1">Based on Actual counselling Data</h4>
                    <p className="text-sm text-blue-800">
                      These predictions are based on actual NEET counselling rounds data. If your rank is better than or
                      equal to the closing rank, you can get admission to that college in the specified round.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-6">
                {predictions.map((result, index) => (
                  <Card key={index} className="overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        {/* College Header */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h4 className="font-bold text-xl mb-2 text-slate-900 leading-tight">
                              {result.collegeName}
                            </h4>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-3">
                              <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                <span>{result.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Building className="h-4 w-4" />
                                <span>{result.instituteType}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <GraduationCap className="h-4 w-4" />
                                <span>Code: {result.instituteCode}</span>
                              </div>
                            </div>
                            <div className="mb-4">
                              <Badge
                                variant="outline"
                                className="bg-purple-100 text-purple-800 border-purple-200 text-sm px-3 py-1"
                              >
                                {result.course}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
                              {index + 1}
                            </div>
                          </div>
                        </div>

                        <Separator />

                        {/* Rounds Section */}
                        <div className="space-y-4">
                          <h5 className="font-semibold text-lg text-slate-800 mb-3">Admission Rounds Analysis</h5>
                          {result.rounds.map((round, idx) => (
                            <div
                              key={idx}
                              className="bg-gradient-to-r from-slate-50 to-slate-100 p-5 rounded-lg border border-slate-200"
                            >
                              <div className="flex flex-wrap items-center gap-3 mb-4">
                                <Badge
                                  variant="outline"
                                  className="bg-blue-100 text-blue-800 border-blue-200 text-sm px-3 py-1"
                                >
                                  {round.roundName}
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className={`${getProbabilityColor(round.probability)} text-sm px-3 py-1`}
                                >
                                  {round.probability} Admission Chance
                                </Badge>
                              </div>

                              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                <div className="text-center p-3 bg-white rounded-md border">
                                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">
                                    Opening Rank
                                  </p>
                                  <p className="font-bold text-slate-900 text-sm">
                                    {Number.parseInt(round.roundData.opening_air_rank).toLocaleString()}
                                  </p>
                                </div>
                                <div className="text-center p-3 bg-white rounded-md border">
                                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">
                                    Closing Rank
                                  </p>
                                  <p className="font-bold text-slate-900 text-sm">
                                    {Number.parseInt(round.roundData.closing_air_rank).toLocaleString()}
                                  </p>
                                </div>
                                <div className="text-center p-3 bg-primary/10 rounded-md border border-primary/20">
                                  <p className="text-xs text-primary font-medium uppercase tracking-wide mb-1">
                                    Your Rank
                                  </p>
                                  <p className="font-bold text-primary text-sm">
                                    {Number.parseInt(rank).toLocaleString()}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* CTA Section */}
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6 text-center">
                  <div className="max-w-2xl mx-auto">
                    <h3 className="text-xl font-bold mb-2">Need Personalized Guidance?</h3>
                    <p className="text-slate-600 mb-4">
                      These predictions are based on previous year data. Get expert counselling from Yogesh Bhaiya for
                      personalized college selection, documentation help, and scholarship assistance.
                    </p>
                    <div className="flex justify-center gap-4 flex-wrap">
                      <Button size="lg" asChild>
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="mr-2 h-5 w-5" />
                          Get Expert counselling
                        </a>
                      </Button>
                      <Button size="lg" variant="outline" onClick={generatePDF}>
                        <Download className="mr-2 h-5 w-5" />
                        Download Report
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <AlertCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">No Predictions Available</h3>
                <p className="text-slate-600 mb-4">
                  Based on your rank, you might need to consider other options or wait for subsequent counselling rounds.
                </p>
                <Button asChild>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Get Expert Guidance
                  </a>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Info Section */}
      {!hasSearched && (
        <div className="grid gap-6 md:grid-cols-3 mt-8">
          <Card>
            <CardContent className="p-6 text-center">
              <GraduationCap className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold mb-2">Round-wise Analysis</h3>
              <p className="text-sm text-slate-600">Shows which round you can get admission in - Round 1 or Round 2</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold mb-2">All Categories</h3>
              <p className="text-sm text-slate-600">
                Category-wise analysis for all NEET categories with exact cutoff data
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold mb-2">Real Data</h3>
              <p className="text-sm text-slate-600">Based on actual NEET counselling rounds cutoff data</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
