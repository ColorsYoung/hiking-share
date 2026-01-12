export type Language = 'th' | 'en';

export const translations = {
  en: {
    nav: {
      brand: "Hiking Share",
      explore: "Explore",
      createTrip: "Create Trip",
      saved: "Saved",
      shareTrip: "Share Trip",
      menu: "Menu"
    },
    sidebar: {
      menu: "Menu",
      exploreFeed: "Explore Feed",
      myTrips: "My Trips",
      savedTrips: "Saved Trips",
      createTrip: "Create Trip",
      settings: "Settings",
      premium: {
        title: "Premium Member",
        desc: "Get access to exclusive routes and discount on gears.",
        button: "Upgrade Now"
      }
    },
    home: {
      heroTitle: "Find Your Hiking Buddy",
      heroSubtitle: "Share costs, make friends, and conquer the trails together.",
      searchPlaceholder: "Search by mountain, province, or location...",
      upcomingTrips: "Upcoming Trips",
      tripsFound: "trips found",
      category: {
        all: "All",
        hiking: "Hiking",
        trekking: "Trekking",
        camping: "Camping",
        climbing: "Climbing"
      },
      noTrips: "No trips found matching your search.",
      clearFilters: "Clear Filters"
    },
    tripCard: {
      spotsLeft: "spots left",
      perPerson: "/ person",
      baht: "฿"
    },
    status: {
      open: "Looking for Members",
      full: "Full",
      completed: "Trip Ended",
      cancelled: "Cancelled"
    },
    difficulty: {
      easy: "Easy",
      moderate: "Moderate",
      hard: "Hard"
    },
    createTrip: {
      title: "Plan a New Trip",
      subtitle: "Share the cost, double the fun.",
      back: "Back",
      nextStep: "Next Step",
      createButton: "Create Trip",
      step1: {
        title: "Basic Info",
        subtitle: "Let's start with the essentials.",
        tripName: "Trip Name",
        tripNamePlaceholder: "e.g. Doi Luang Chiang Dao Stargazing",
        location: "Location",
        locationPlaceholder: "Province or Mountain Name",
        tripDate: "Trip Date",
        maxMembers: "Max Members",
        difficulty: "Difficulty Level"
      },
      step2: {
        title: "Budget Breakdown",
        subtitle: "Break down the shared costs.",
        vanCost: "Van / Transportation",
        vanCostPlaceholder: "Enter van cost",
        porterCost: "Porter Service",
        porterCostPlaceholder: "Enter porter cost",
        foodCost: "Food & Supplies",
        foodCostPlaceholder: "Enter food cost",
        totalBudget: "Total Budget",
        costPerPerson: "Cost Per Person",
        baht: "฿"
      }
    }
  },
  th: {
    nav: {
      brand: "Hiking Share",
      explore: "หน้าแรก",
      createTrip: "สร้างทริป",
      saved: "ที่บันทึกไว้",
      shareTrip: "หาเพื่อนหาร",
      menu: "เมนู"
    },
    sidebar: {
      menu: "เมนู",
      exploreFeed: "หน้าแรก",
      myTrips: "ทริปของฉัน",
      savedTrips: "ที่บันทึกไว้",
      createTrip: "สร้างทริป",
      settings: "ตั้งค่า",
      premium: {
        title: "สมาชิกพรีเมียม",
        desc: "เข้าถึงเส้นทางลับและส่วนลดอุปกรณ์เดินป่า",
        button: "อัปเกรดเลย"
      }
    },
    home: {
      heroTitle: "หาเพื่อนเดินป่า หารค่าทริป",
      heroSubtitle: "พื้นที่รวมตัวของคนรักธรรมชาติ ไม่ว่าจะมือใหม่หรือสายลุย ก็ไม่เหงาอีกต่อไป",
      searchPlaceholder: "ค้นหาภูเขา, จังหวัด, หรือสถานที่...",
      upcomingTrips: "ทริปที่เปิดรับสมัคร",
      tripsFound: "ทริปที่พบ",
      category: {
        all: "ทั้งหมด",
        hiking: "เดินป่า",
        trekking: "เทรคกิ้ง",
        camping: "แคมป์ปิ้ง",
        climbing: "ปีนผา"
      },
      noTrips: "ไม่พบทริปที่คุณค้นหา",
      clearFilters: "ล้างตัวเลือกทั้งหมด"
    },
    tripCard: {
      spotsLeft: "ที่ว่าง",
      perPerson: "/ คน",
      baht: "฿"
    },
    status: {
      open: "หาคนหาร",
      full: "เต็มแล้ว",
      completed: "จบทริป",
      cancelled: "ยกเลิก"
    },
    difficulty: {
      easy: "ง่าย",
      moderate: "ปานกลาง",
      hard: "ยาก"
    },
    createTrip: {
      title: "วางแผนทริปใหม่",
      subtitle: "หารค่าใช้จ่าย สนุกเท่าตัว",
      back: "ย้อนกลับ",
      nextStep: "ถัดไป",
      createButton: "สร้างทริป",
      step1: {
        title: "ข้อมูลพื้นฐาน",
        subtitle: "เริ่มต้นด้วยข้อมูลสำคัญกันก่อน",
        tripName: "ชื่อทริป",
        tripNamePlaceholder: "เช่น ดอยหลวงเชียงดาวดูดาว",
        location: "สถานที่",
        locationPlaceholder: "จังหวัด หรือ ชื่อภูเขา",
        tripDate: "วันที่เดินทาง",
        maxMembers: "จำนวนคนสูงสุด",
        difficulty: "ระดับความยาก"
      },
      step2: {
        title: "รายละเอียดค่าใช้จ่าย",
        subtitle: "แจกแจงค่าใช้จ่ายที่จะหารกัน",
        vanCost: "ค่ารถตู้ / คมนาคม",
        vanCostPlaceholder: "ระบุค่ารถตู้",
        porterCost: "ค่าพนักงานหาม",
        porterCostPlaceholder: "ระบุค่าพนักงานหาม",
        foodCost: "ค่าอาหาร & เสบียง",
        foodCostPlaceholder: "ระบุค่าอาหาร",
        totalBudget: "งบรวมทั้งหมด",
        costPerPerson: "ราคาต่อคน",
        baht: "฿"
      }
    }
  }
};
