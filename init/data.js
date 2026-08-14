const hotels = [
    {
        name: "Royal Palace Hotel",
        city: "Jaipur",
        state: "Rajasthan",
        latitude: 26.9124,
        longitude: 75.7873,
        description: "Luxury hotel near Hawa Mahal with premium rooms and modern amenities.",
        price: 4500,
        rating: 4.7,
        roomsAvailable: 25,
        image: {
            filename: "image1",
            url: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
        },
        amenities: ["WiFi", "Pool", "Restaurant", "Parking", "Gym"]
    },

    {
        name: "Lake View Resort",
        city: "Udaipur",
        state: "Rajasthan",
        latitude: 24.5854,
        longitude: 73.7125,
        description: "Beautiful lakeside resort offering scenic views and comfortable stays.",
        price: 6200,
        rating: 4.8,
        roomsAvailable: 18,
        image: {
            filename: "image2",
            url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        },
        amenities: ["WiFi", "Pool", "Spa", "Restaurant"]
    },

    {
        name: "Desert Heritage Inn",
        city: "Jaisalmer",
        state: "Rajasthan",
        latitude: 26.9157,
        longitude: 70.9083,
        description: "Traditional Rajasthani hotel with desert safari experiences.",
        price: 3500,
        rating: 4.5,
        roomsAvailable: 30,
        image: {
            filename: "image3",
            url: "https://images.unsplash.com/photo-1582719508461-905c673771fd"
        },
        amenities: ["WiFi", "Restaurant", "Parking"]
    },

    {
        name: "Golden Sands Hotel",
        city: "Jodhpur",
        state: "Rajasthan",
        latitude: 26.2389,
        longitude: 73.0243,
        description: "Modern hotel blending heritage architecture with comfort.",
        price: 3900,
        rating: 4.4,
        roomsAvailable: 22,
        image: {
            filename: "image4",
            url: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c"
        },
        amenities: ["WiFi", "Restaurant", "Pool"]
    },

    {
        name: "Mountain Breeze Hotel",
        city: "Manali",
        state: "Himachal Pradesh",
        latitude: 32.2432,
        longitude: 77.1892,
        description: "Comfortable mountain retreat with stunning valley views.",
        price: 4800,
        rating: 4.6,
        roomsAvailable: 20,
        image: {
            filename: "image5",
            url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
        },
        amenities: ["WiFi", "Parking", "Restaurant", "Room Service"]
    },

    {
        name: "Snow Peak Resort",
        city: "Shimla",
        state: "Himachal Pradesh",
        latitude: 31.1048,
        longitude: 77.1734,
        description: "Elegant hill station resort perfect for family vacations.",
        price: 5100,
        rating: 4.7,
        roomsAvailable: 28,
        image: {
            filename: "image6",
            url: "https://images.unsplash.com/photo-1455587734955-081b22074882"
        },
        amenities: ["WiFi", "Restaurant", "Parking"]
    },

    {
        name: "Ocean Pearl Resort",
        city: "Goa",
        state: "Goa",
        latitude: 15.2993,
        longitude: 74.1240,
        description: "Beachfront resort featuring luxury rooms and sea views.",
        price: 7800,
        rating: 4.9,
        roomsAvailable: 15,
        image: {
            filename: "image7",
            url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
        },
        amenities: ["WiFi", "Pool", "Beach Access", "Spa", "Bar"]
    },

    {
        name: "Sunset Beach Hotel",
        city: "Goa",
        state: "Goa",
        latitude: 15.4909,
        longitude: 73.8278,
        description: "Relaxing beachside property with water sports activities.",
        price: 6900,
        rating: 4.6,
        roomsAvailable: 19,
        image: {
            filename: "image8",
            url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
        },
        amenities: ["WiFi", "Pool", "Restaurant", "Beach Access"]
    },

    {
        name: "Green Valley Stay",
        city: "Munnar",
        state: "Kerala",
        latitude: 10.0889,
        longitude: 77.0595,
        description: "Nature-inspired resort surrounded by tea gardens.",
        price: 3800,
        rating: 4.4,
        roomsAvailable: 24,
        image: {
            filename: "image9",
            url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        },
        amenities: ["WiFi", "Restaurant", "Parking"]
    },

    {
        name: "Backwater Bliss Resort",
        city: "Alleppey",
        state: "Kerala",
        latitude: 9.4981,
        longitude: 76.3388,
        description: "Peaceful resort overlooking Kerala's famous backwaters.",
        price: 5500,
        rating: 4.8,
        roomsAvailable: 17,
        image: {
            filename: "image10",
            url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        },
        amenities: ["WiFi", "Pool", "Restaurant", "Boat Ride"]
    },

    {
        name: "City Central Hotel",
        city: "Delhi",
        state: "Delhi",
        latitude: 28.6139,
        longitude: 77.2090,
        description: "Business hotel located in the heart of the city.",
        price: 5200,
        rating: 4.3,
        roomsAvailable: 40,
        image: {
            filename: "image11",
            url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        },
        amenities: ["WiFi", "Gym", "Conference Hall", "Restaurant"]
    },

    {
        name: "Capital Residency",
        city: "Delhi",
        state: "Delhi",
        latitude: 28.6280,
        longitude: 77.2180,
        description: "Premium hotel ideal for corporate and leisure travelers.",
        price: 6000,
        rating: 4.5,
        roomsAvailable: 35,
        image: {
            filename: "image12",
            url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        },
        amenities: ["WiFi", "Gym", "Restaurant", "Parking"]
    },

    {
        name: "Riverfront Residency",
        city: "Rishikesh",
        state: "Uttarakhand",
        latitude: 30.0869,
        longitude: 78.2676,
        description: "Peaceful stay near the Ganges with yoga facilities.",
        price: 3200,
        rating: 4.5,
        roomsAvailable: 19,
        image: {
            filename: "image13",
            url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        },
        amenities: ["WiFi", "Yoga Center", "Restaurant"]
    },

    {
        name: "Garden City Resort",
        city: "Bengaluru",
        state: "Karnataka",
        latitude: 12.9716,
        longitude: 77.5946,
        description: "Elegant resort offering a relaxing urban escape.",
        price: 6100,
        rating: 4.6,
        roomsAvailable: 26,
        image: {
            filename: "image14",
            url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        },
        amenities: ["WiFi", "Pool", "Spa", "Restaurant"]
    },

    {
        name: "Charminar Grand Hotel",
        city: "Hyderabad",
        state: "Telangana",
        latitude: 17.3616,
        longitude: 78.4747,
        description: "Luxury hotel inspired by Hyderabad's rich heritage.",
        price: 5300,
        rating: 4.5,
        roomsAvailable: 32,
        image: {
            filename: "image15",
            url: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        },
        amenities: ["WiFi", "Restaurant", "Gym", "Parking"]
    }
];

module.exports = hotels;