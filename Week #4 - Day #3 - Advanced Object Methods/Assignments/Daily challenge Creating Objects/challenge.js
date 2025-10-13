// Daily Challenge: Creating Objects

console.log("=== Daily Challenge: Creating Objects ===");

// Create Video class
class Video {
    constructor(title, uploader, time) {
        this.title = title;
        this.uploader = uploader;
        this.time = time;
    }
    
    // Method to display watch message
    watch() {
        return `${this.uploader} watched all ${this.time} of ${this.title}!`;
    }
}

console.log("\n=== Creating Video Instances ===");

// Instantiate first Video instance
const video1 = new Video("JavaScript Tutorial", "CodeAcademy", 120);
console.log("Video 1:", video1.watch());

// Instantiate second Video instance with different values
const video2 = new Video("Python Basics", "TechGuru", 180);
console.log("Video 2:", video2.watch());

console.log("\n=== Bonus: Array of Video Data ===");

// Bonus: Array to store data for five Video instances
// Using array of objects as the best data structure
const videoDataArray = [
    { title: "HTML & CSS Fundamentals", uploader: "WebMaster", time: 240 },
    { title: "React Components Guide", uploader: "ReactPro", time: 300 },
    { title: "Node.js Backend", uploader: "ServerExpert", time: 420 },
    { title: "Database Design", uploader: "DataGuru", time: 360 },
    { title: "Mobile App Development", uploader: "AppBuilder", time: 480 }
];

console.log("Video data array created with", videoDataArray.length, "entries");

console.log("\n=== Bonus: Loop Through Array to Create Instances ===");

// Bonus: Loop through array to instantiate Video instances
const videoInstances = [];

videoDataArray.forEach((videoData, index) => {
    const videoInstance = new Video(videoData.title, videoData.uploader, videoData.time);
    videoInstances.push(videoInstance);
    console.log(`Video ${index + 1}:`, videoInstance.watch());
});

console.log("\n=== Summary ===");
console.log(`Total videos created: ${videoInstances.length + 2}`); // +2 for video1 and video2
console.log("All video instances are working correctly!");

console.log("\n=== Additional Features Demo ===");

// Additional method to convert time to minutes and seconds
Video.prototype.getFormattedTime = function() {
    const minutes = Math.floor(this.time / 60);
    const seconds = this.time % 60;
    return `${minutes}m ${seconds}s`;
};

console.log("\nFormatted time examples:");
console.log(`${video1.title}: ${video1.getFormattedTime()}`);
console.log(`${video2.title}: ${video2.getFormattedTime()}`);

// Method to get video info
Video.prototype.getInfo = function() {
    return {
        title: this.title,
        uploader: this.uploader,
        duration: this.getFormattedTime(),
        durationSeconds: this.time
    };
};

console.log("\nVideo info example:");
console.log(video1.getInfo());