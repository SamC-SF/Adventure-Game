// Game Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const inventoryEl = document.getElementById('inventory');
const statusEl = document.getElementById('status');

// Game Constants
const TILE_SIZE = 20;
const PLAYER_SIZE = 12;
const OBJECT_SIZE = 10;
const ENEMY_SIZE = 12;

// Game State
let player = {
    x: 100, // Spawn in safe area (away from walls)
    y: 100, // Spawn in safe area (away from walls)
    room: 0,
    inventory: ['sword'], // Start with sword
    hasChalice: false,
    health: 10,
    maxHealth: 10
};

let objects = [];
let enemies = [];
let gates = [];
let rooms = [];
let mazeWalls = []; // Array of walls for each room

// Room Definitions (x, y, width, height)
rooms = [
    { x: 0, y: 0, width: 800, height: 600, name: "Starting Room" },
    { x: 800, y: 0, width: 600, height: 400, name: "Castle" },
    { x: 0, y: 600, width: 600, height: 400, name: "Maze" },
    { x: 800, y: 400, width: 600, height: 600, name: "Dungeon" },
    { x: 1400, y: 0, width: 500, height: 500, name: "Tower" },
    { x: 1400, y: 500, width: 600, height: 500, name: "Crypt" },
    { x: 0, y: 1000, width: 800, height: 500, name: "Forest" },
    { x: 800, y: 1000, width: 600, height: 500, name: "Temple" },
    { x: 2000, y: 0, width: 600, height: 600, name: "Palace" },
    { x: 2000, y: 600, width: 500, height: 900, name: "Final Chamber" }
];

// Initialize Objects
function initObjects() {
    objects = [
        { type: 'key', x: 150, y: 150, room: 0, color: '#ffd700', collected: false },
        { type: 'key', x: 950, y: 200, room: 1, color: '#ffd700', collected: false },
        { type: 'key', x: 200, y: 750, room: 2, color: '#ffd700', collected: false },
        { type: 'key', x: 1100, y: 600, room: 3, color: '#ffd700', collected: false },
        { type: 'key', x: 1650, y: 250, room: 4, color: '#ffd700', collected: false },
        { type: 'key', x: 1700, y: 700, room: 5, color: '#ffd700', collected: false },
        { type: 'key', x: 400, y: 1200, room: 6, color: '#ffd700', collected: false },
        { type: 'key', x: 1100, y: 1200, room: 7, color: '#ffd700', collected: false },
        { type: 'key', x: 2300, y: 300, room: 8, color: '#ffd700', collected: false },
        { type: 'chalice', x: 2250, y: 900, room: 9, color: '#ff6b6b', collected: false },
        { type: 'bridge', x: 500, y: 300, room: 0, color: '#8b4513', collected: false }
    ];
}

// Initialize Gates
function initGates() {
    gates = [
        // Room 0 gates
        { x: 800, y: 200, width: 20, height: 100, room: 0, requiresKey: true, open: false, color: '#8b4513' },
        { x: 400, y: 600, width: 100, height: 20, room: 0, requiresKey: true, open: false, color: '#8b4513' },
        // Room 1 gates
        { x: 800, y: 500, width: 20, height: 100, room: 1, requiresKey: true, open: false, color: '#8b4513' },
        { x: 1400, y: 300, width: 20, height: 100, room: 1, requiresKey: true, open: false, color: '#8b4513' },
        // Room 2 gates
        { x: 600, y: 600, width: 100, height: 20, room: 2, requiresKey: true, open: false, color: '#8b4513' },
        // Room 3 gates
        { x: 800, y: 400, width: 20, height: 100, room: 3, requiresKey: true, open: false, color: '#8b4513' },
        { x: 1400, y: 700, width: 20, height: 100, room: 3, requiresKey: true, open: false, color: '#8b4513' },
        // Room 4 gates
        { x: 1400, y: 500, width: 20, height: 100, room: 4, requiresKey: true, open: false, color: '#8b4513' },
        { x: 1900, y: 300, width: 20, height: 100, room: 4, requiresKey: true, open: false, color: '#8b4513' },
        // Room 5 gates
        { x: 1400, y: 500, width: 20, height: 100, room: 5, requiresKey: true, open: false, color: '#8b4513' },
        { x: 2000, y: 750, width: 100, height: 20, room: 5, requiresKey: true, open: false, color: '#8b4513' },
        // Room 6 gates
        { x: 800, y: 1000, width: 100, height: 20, room: 6, requiresKey: true, open: false, color: '#8b4513' },
        // Room 7 gates
        { x: 800, y: 1000, width: 100, height: 20, room: 7, requiresKey: true, open: false, color: '#8b4513' },
        { x: 1400, y: 1250, width: 20, height: 100, room: 7, requiresKey: true, open: false, color: '#8b4513' },
        // Room 8 gates
        { x: 2000, y: 300, width: 20, height: 100, room: 8, requiresKey: true, open: false, color: '#8b4513' },
        { x: 2600, y: 300, width: 20, height: 100, room: 8, requiresKey: true, open: false, color: '#8b4513' },
        // Room 9 gates
        { x: 2000, y: 600, width: 20, height: 100, room: 9, requiresKey: true, open: false, color: '#8b4513' }
    ];
}

// Initialize Enemies
function initEnemies() {
    enemies = [
        // Room 0 - Starting Room
        { x: 200, y: 200, room: 0, vx: 1, vy: 0, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 600, y: 400, room: 0, vx: 0, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 300, y: 300, room: 0, vx: -1, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 500, y: 200, room: 0, vx: 1, vy: -1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        // Room 1 - Castle
        { x: 1000, y: 300, room: 1, vx: 1, vy: 0, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 950, y: 150, room: 1, vx: -1, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 1200, y: 200, room: 1, vx: 0, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1100, y: 100, room: 1, vx: 1, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 1050, y: 250, room: 1, vx: -1, vy: 0, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        // Room 2 - Maze
        { x: 300, y: 700, room: 2, vx: 0, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 500, y: 750, room: 2, vx: 1, vy: -1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 200, y: 800, room: 2, vx: 1, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 400, y: 650, room: 2, vx: -1, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 550, y: 800, room: 2, vx: 0, vy: -1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        // Room 3 - Dungeon
        { x: 1000, y: 700, room: 3, vx: 1, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1100, y: 500, room: 3, vx: -1, vy: 0, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 1200, y: 900, room: 3, vx: 0, vy: -1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 900, y: 600, room: 3, vx: 1, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 1050, y: 800, room: 3, vx: -1, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1150, y: 550, room: 3, vx: 1, vy: -1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        // Room 4 - Tower
        { x: 1500, y: 400, room: 4, vx: 0, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1650, y: 200, room: 4, vx: 1, vy: 0, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 1600, y: 350, room: 4, vx: -1, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1550, y: 250, room: 4, vx: 1, vy: -1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 1700, y: 300, room: 4, vx: 0, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        // Room 5 - Crypt
        { x: 1700, y: 700, room: 5, vx: 1, vy: 0, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1600, y: 600, room: 5, vx: 0, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 1800, y: 750, room: 5, vx: -1, vy: -1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1500, y: 800, room: 5, vx: 1, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 1750, y: 650, room: 5, vx: -1, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1650, y: 850, room: 5, vx: 1, vy: -1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        // Room 6 - Forest
        { x: 400, y: 1200, room: 6, vx: 1, vy: 0, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 200, y: 1100, room: 6, vx: 0, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 600, y: 1250, room: 6, vx: -1, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 300, y: 1300, room: 6, vx: 1, vy: -1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 500, y: 1150, room: 6, vx: -1, vy: 0, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 250, y: 1200, room: 6, vx: 1, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        // Room 7 - Temple
        { x: 1100, y: 1200, room: 7, vx: 0, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1000, y: 1100, room: 7, vx: 1, vy: 0, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 1300, y: 1250, room: 7, vx: -1, vy: 1, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1200, y: 1300, room: 7, vx: 1, vy: -1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 1050, y: 1250, room: 7, vx: -1, vy: 0, type: 'dragon', color: '#ff4500', health: 3, maxHealth: 3 },
        { x: 1150, y: 1150, room: 7, vx: 1, vy: 1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        // Room 8 - Palace
        { x: 2300, y: 300, room: 8, vx: 1, vy: 0, type: 'dragon', color: '#ff4500', health: 4, maxHealth: 4 },
        { x: 2200, y: 200, room: 8, vx: 0, vy: 1, type: 'dragon', color: '#ff4500', health: 4, maxHealth: 4 },
        { x: 2400, y: 400, room: 8, vx: -1, vy: 1, type: 'dragon', color: '#ff4500', health: 4, maxHealth: 4 },
        { x: 2500, y: 300, room: 8, vx: 1, vy: -1, type: 'dragon', color: '#ff4500', health: 4, maxHealth: 4 },
        { x: 2250, y: 500, room: 8, vx: 0, vy: -1, type: 'bat', color: '#8b008b', health: 2, maxHealth: 2 },
        { x: 2350, y: 250, room: 8, vx: -1, vy: 1, type: 'dragon', color: '#ff4500', health: 4, maxHealth: 4 },
        { x: 2450, y: 350, room: 8, vx: 1, vy: 0, type: 'dragon', color: '#ff4500', health: 4, maxHealth: 4 },
        // Room 9 - Final Chamber
        { x: 2250, y: 900, room: 9, vx: 1, vy: 0, type: 'dragon', color: '#ff4500', health: 5, maxHealth: 5 },
        { x: 2200, y: 800, room: 9, vx: 0, vy: 1, type: 'dragon', color: '#ff4500', health: 5, maxHealth: 5 },
        { x: 2400, y: 1000, room: 9, vx: -1, vy: 1, type: 'dragon', color: '#ff4500', health: 5, maxHealth: 5 },
        { x: 2300, y: 1200, room: 9, vx: 1, vy: -1, type: 'dragon', color: '#ff4500', health: 5, maxHealth: 5 },
        { x: 2250, y: 1100, room: 9, vx: 0, vy: 0, type: 'dragon', color: '#ff4500', health: 5, maxHealth: 5 },
        { x: 2150, y: 950, room: 9, vx: 1, vy: 1, type: 'dragon', color: '#ff4500', health: 5, maxHealth: 5 },
        { x: 2350, y: 850, room: 9, vx: -1, vy: -1, type: 'dragon', color: '#ff4500', health: 5, maxHealth: 5 }
    ];
}

// Check if a wall would block an important location
function wouldBlockImportantLocation(wall, roomIndex) {
    const safeRadius = 60; // Safe radius around important locations
    
    // Check spawn point (room 0)
    if (roomIndex === 0) {
        const spawnX = 100;
        const spawnY = 100;
        if (wall.x < spawnX + safeRadius && wall.x + wall.width > spawnX - safeRadius &&
            wall.y < spawnY + safeRadius && wall.y + wall.height > spawnY - safeRadius) {
            return true;
        }
    }
    
    // Check all objects in this room
    for (let obj of objects) {
        if (obj.room === roomIndex && !obj.collected) {
            if (wall.x < obj.x + safeRadius && wall.x + wall.width > obj.x - safeRadius &&
                wall.y < obj.y + safeRadius && wall.y + wall.height > obj.y - safeRadius) {
                return true;
            }
        }
    }
    
    // Check all gates in this room
    for (let gate of gates) {
        if (gate.room === roomIndex) {
            const gateCenterX = gate.x + gate.width / 2;
            const gateCenterY = gate.y + gate.height / 2;
            if (wall.x < gateCenterX + safeRadius && wall.x + wall.width > gateCenterX - safeRadius &&
                wall.y < gateCenterY + safeRadius && wall.y + wall.height > gateCenterY - safeRadius) {
                return true;
            }
        }
    }
    
    return false;
}

// Generate maze walls for a room (easier, simpler)
function generateMazeWalls(roomIndex) {
    const room = rooms[roomIndex];
    const walls = [];
    const cellSize = 50; // Larger cells for easier maze
    const wallThickness = 8; // Thinner walls
    
    // No perimeter walls - rooms are open
    
    // Calculate grid dimensions
    const cols = Math.floor((room.width - 40) / cellSize);
    const rows = Math.floor((room.height - 40) / cellSize);
    
    // Create a simple maze pattern with fewer walls
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const x = room.x + 20 + col * cellSize;
            const y = room.y + 20 + row * cellSize;
            
            // Fewer horizontal walls (every 3rd row, with more gaps)
            if (row % 3 === 0 && col % 5 !== 0) {
                const wall = {
                    x: x,
                    y: y,
                    width: cellSize - 5,
                    height: wallThickness,
                    room: roomIndex
                };
                if (!wouldBlockImportantLocation(wall, roomIndex)) {
                    walls.push(wall);
                }
            }
            
            // Fewer vertical walls (every 3rd column, with more gaps)
            if (col % 3 === 0 && row % 5 !== 0) {
                const wall = {
                    x: x,
                    y: y,
                    width: wallThickness,
                    height: cellSize - 5,
                    room: roomIndex
                };
                if (!wouldBlockImportantLocation(wall, roomIndex)) {
                    walls.push(wall);
                }
            }
        }
    }
    
    // Add fewer random walls for easier navigation
    for (let i = 0; i < Math.floor(cols * rows * 0.1); i++) {
        const col = Math.floor(Math.random() * cols);
        const row = Math.floor(Math.random() * rows);
        const x = room.x + 20 + col * cellSize;
        const y = room.y + 20 + row * cellSize;
        
        // Randomly choose horizontal or vertical
        let wall;
        if (Math.random() > 0.5) {
            wall = {
                x: x,
                y: y,
                width: cellSize - 5,
                height: wallThickness,
                room: roomIndex
            };
        } else {
            wall = {
                x: x,
                y: y,
                width: wallThickness,
                height: cellSize - 5,
                room: roomIndex
            };
        }
        
        if (!wouldBlockImportantLocation(wall, roomIndex)) {
            walls.push(wall);
        }
    }
    
    return walls;
}

// Initialize maze walls for all rooms
function initMazeWalls() {
    mazeWalls = [];
    for (let i = 0; i < rooms.length; i++) {
        const roomWalls = generateMazeWalls(i);
        mazeWalls.push(...roomWalls);
    }
}

// Check which room player is in
function getCurrentRoom() {
    for (let i = 0; i < rooms.length; i++) {
        const room = rooms[i];
        if (player.x >= room.x && player.x < room.x + room.width &&
            player.y >= room.y && player.y < room.y + room.height) {
            return i;
        }
    }
    return 0;
}

// Get which room a position is in
function getRoomForPosition(x, y) {
    for (let i = 0; i < rooms.length; i++) {
        const room = rooms[i];
        if (x >= room.x && x < room.x + room.width &&
            y >= room.y && y < room.y + room.height) {
            return i;
        }
    }
    return -1; // Outside all rooms
}

// Check collision with walls
function checkWallCollision(newX, newY) {
    // Determine which room the new position would be in
    const newRoomIndex = getRoomForPosition(newX, newY);
    
    // Check all gates (not just in one room, since gates connect rooms)
    // First check for closed gates blocking the path
    for (let gate of gates) {
        if (!gate.open) {
            // Check if new position would collide with closed gate
            if (newX < gate.x + gate.width && newX + PLAYER_SIZE > gate.x &&
                newY < gate.y + gate.height && newY + PLAYER_SIZE > gate.y) {
                return true; // Blocked by closed gate
            }
        }
    }
    
    // If outside all rooms, check if passing through an open gate
    if (newRoomIndex === -1) {
        for (let gate of gates) {
            if (gate.open) {
                // Check if new position overlaps with the open gate area
                if (newX < gate.x + gate.width && newX + PLAYER_SIZE > gate.x &&
                    newY < gate.y + gate.height && newY + PLAYER_SIZE > gate.y) {
                    return false; // Allow passage through open gate
                }
            }
        }
        return true; // Block if outside all rooms and not passing through gate
    }
    
    const newRoom = rooms[newRoomIndex];
    
    // Check maze walls in the new room
    for (let wall of mazeWalls) {
        if (wall.room === newRoomIndex) {
            if (newX < wall.x + wall.width && newX + PLAYER_SIZE > wall.x &&
                newY < wall.y + wall.height && newY + PLAYER_SIZE > wall.y) {
                return true; // Blocked by maze wall
            }
        }
    }
    
    // Check room boundaries for the new room
    if (newX < newRoom.x + 10 || newX > newRoom.x + newRoom.width - 10 ||
        newY < newRoom.y + 10 || newY > newRoom.y + newRoom.height - 10) {
        // If at boundary, check if there's an open gate allowing passage
        for (let gate of gates) {
            if (gate.open) {
                // Check if position is within gate area
                if (newX < gate.x + gate.width && newX + PLAYER_SIZE > gate.x &&
                    newY < gate.y + gate.height && newY + PLAYER_SIZE > gate.y) {
                    return false; // Allow passage through open gate
                }
            }
        }
        return true; // Block at boundary if no open gate
    }
    
    return false;
}

// Check object collision
function checkObjectCollision() {
    for (let obj of objects) {
        if (!obj.collected && obj.room === player.room) {
            const dist = Math.sqrt(
                Math.pow(player.x - obj.x, 2) + Math.pow(player.y - obj.y, 2)
            );
            if (dist < 25) {
                obj.collected = true;
                if (obj.type === 'key') {
                    player.inventory.push('key');
                } else if (obj.type === 'sword') {
                    player.inventory.push('sword');
                } else if (obj.type === 'chalice') {
                    player.hasChalice = true;
                    statusEl.textContent = 'Return the Chalice to the starting room!';
                } else if (obj.type === 'bridge') {
                    player.inventory.push('bridge');
                }
                updateInventory();
            }
        }
    }
}

// Update inventory display
function updateInventory() {
    inventoryEl.textContent = player.inventory.join(', ') || 'Empty';
}

// Check win condition
function checkWin() {
    if (player.hasChalice && player.room === 0) {
        const startRoom = rooms[0];
        if (player.x > startRoom.x + 50 && player.x < startRoom.x + startRoom.width - 50 &&
            player.y > startRoom.y + 50 && player.y < startRoom.y + startRoom.height - 50) {
            statusEl.textContent = 'YOU WIN! You returned the Enchanted Chalice!';
            statusEl.style.color = '#ffd700';
            return true;
        }
    }
    return false;
}

// Check enemy collision (deal damage to player)
function checkEnemyCollision() {
    for (let enemy of enemies) {
        if (enemy.room === player.room) {
            const dist = Math.sqrt(
                Math.pow(player.x - enemy.x, 2) + Math.pow(player.y - enemy.y, 2)
            );
            if (dist < 20) {
                // Player touched enemy - deal damage
                const damage = enemy.type === 'dragon' ? 2 : 1; // Dragons deal 2 damage, bats deal 1
                player.health -= damage;
                
                if (player.health <= 0) {
                    // Player died - reset
                    player.x = 100;
                    player.y = 100;
                    player.room = 0;
                    player.inventory = ['sword']; // Keep sword on respawn
                    player.hasChalice = false;
                    player.health = 10; // Reset health
                    statusEl.textContent = 'You were defeated! Starting over...';
                    statusEl.style.color = '#4a90e2';
                    // Reset objects
                    for (let obj of objects) {
                        obj.collected = false;
                    }
                    // Reset enemies
                    initEnemies();
                    updateInventory();
                } else {
                    statusEl.textContent = `Hit! Health: ${player.health}/10`;
                    statusEl.style.color = '#ff0000';
                    setTimeout(() => {
                        statusEl.style.color = '#4a90e2';
                    }, 1000);
                }
            }
        }
    }
}

// Handle click to attack enemies
function attackEnemyAtPosition(clickX, clickY) {
    if (!player.inventory.includes('sword')) {
        statusEl.textContent = 'You need a sword to fight!';
        return;
    }
    
    // Convert canvas click position to world coordinates using camera
    const room = rooms[player.room];
    const worldX = clickX + camera.x;
    const worldY = clickY + camera.y;
    
    const attackRange = 40; // Melee attack range (close combat)
    
    for (let i = 0; i < enemies.length; i++) {
        const enemy = enemies[i];
        if (enemy.room === player.room) {
            const dist = Math.sqrt(
                Math.pow(worldX - enemy.x, 2) + Math.pow(worldY - enemy.y, 2)
            );
            if (dist < attackRange) {
                // Hit the enemy
                enemy.health -= 1;
                if (enemy.health <= 0) {
                    // Enemy defeated
                    enemies.splice(i, 1);
                    statusEl.textContent = 'Enemy defeated!';
                    statusEl.style.color = '#00ff00';
                    setTimeout(() => {
                        statusEl.style.color = '#4a90e2';
                    }, 2000);
                } else {
                    statusEl.textContent = `Enemy hit! (${enemy.health} health remaining)`;
                    statusEl.style.color = '#ffaa00';
                    setTimeout(() => {
                        statusEl.style.color = '#4a90e2';
                    }, 1500);
                }
                return true; // Hit an enemy
            }
        }
    }
    
    statusEl.textContent = 'Missed! Click on enemies to attack.';
    statusEl.style.color = '#ff0000';
    setTimeout(() => {
        statusEl.style.color = '#4a90e2';
    }, 1500);
    return false;
}

// Check if enemy would collide with maze walls
function checkEnemyWallCollision(enemy, newX, newY) {
    const enemyRoom = getEnemyRoom(enemy);
    
    // Check maze walls
    for (let wall of mazeWalls) {
        if (wall.room === enemyRoom) {
            const enemySize = enemy.type === 'dragon' ? ENEMY_SIZE * 2 : ENEMY_SIZE;
            if (newX < wall.x + wall.width && newX + enemySize > wall.x &&
                newY < wall.y + wall.height && newY + enemySize > wall.y) {
                return true;
            }
        }
    }
    
    // Check room boundaries
    const room = rooms[enemyRoom];
    if (newX <= room.x + 10 || newX >= room.x + room.width - 10 ||
        newY <= room.y + 10 || newY >= room.y + room.height - 10) {
        return true;
    }
    
    return false;
}

// Update enemies
function updateEnemies() {
    for (let enemy of enemies) {
        enemy.room = getEnemyRoom(enemy);
        
        const room = rooms[enemy.room];
        const enemySize = enemy.type === 'dragon' ? ENEMY_SIZE * 2 : ENEMY_SIZE;
        const chaseRange = 40; // Same as player attack range
        
        // Check if player is in range (same room and within chase range)
        let shouldChase = false;
        if (enemy.room === player.room) {
            const distToPlayer = Math.sqrt(
                Math.pow(enemy.x - player.x, 2) + Math.pow(enemy.y - player.y, 2)
            );
            if (distToPlayer < chaseRange) {
                shouldChase = true;
            }
        }
        
        let newX = enemy.x;
        let newY = enemy.y;
        
        if (shouldChase) {
            // Chase player
            const dx = player.x - enemy.x;
            const dy = player.y - enemy.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist > 0) {
                const speed = enemy.type === 'dragon' ? 2 : 1.5;
                newX = enemy.x + (dx / dist) * speed;
                newY = enemy.y + (dy / dist) * speed;
            }
        } else {
            // Simple AI: bounce off walls
            newX = enemy.x + enemy.vx;
            newY = enemy.y + enemy.vy;
        }
        
        // Check for collisions with walls
        if (checkEnemyWallCollision(enemy, newX, enemy.y)) {
            if (!shouldChase) {
                enemy.vx = -enemy.vx;
            }
            newX = enemy.x;
        }
        if (checkEnemyWallCollision(enemy, enemy.x, newY)) {
            if (!shouldChase) {
                enemy.vy = -enemy.vy;
            }
            newY = enemy.y;
        }
        
        // Also bounce off room boundaries
        if (newX <= room.x + 10 || newX >= room.x + room.width - 10) {
            if (!shouldChase) {
                enemy.vx = -enemy.vx;
            }
            newX = enemy.x;
        }
        if (newY <= room.y + 10 || newY >= room.y + room.height - 10) {
            if (!shouldChase) {
                enemy.vy = -enemy.vy;
            }
            newY = enemy.y;
        }
        
        enemy.x = newX;
        enemy.y = newY;
        
        // Keep enemy in bounds
        enemy.x = Math.max(room.x + 10, Math.min(room.x + room.width - 10, enemy.x));
        enemy.y = Math.max(room.y + 10, Math.min(room.y + room.height - 10, enemy.y));
    }
}

function getEnemyRoom(enemy) {
    for (let i = 0; i < rooms.length; i++) {
        const room = rooms[i];
        if (enemy.x >= room.x && enemy.x < room.x + room.width &&
            enemy.y >= room.y && enemy.y < room.y + room.height) {
            return i;
        }
    }
    return 0;
}

// Try to open gate
function tryOpenGate() {
    for (let gate of gates) {
        if (gate.room === player.room && !gate.open && gate.requiresKey) {
            const dist = Math.sqrt(
                Math.pow(player.x - (gate.x + gate.width/2), 2) + 
                Math.pow(player.y - (gate.y + gate.height/2), 2)
            );
            if (dist < 50 && player.inventory.includes('key')) {
                gate.open = true;
                const keyIndex = player.inventory.indexOf('key');
                player.inventory.splice(keyIndex, 1);
                updateInventory();
                statusEl.textContent = 'Gate opened!';
            }
        }
    }
}

// Draw functions (with camera offset)
function drawRoom(room, cameraX, cameraY) {
    ctx.strokeStyle = '#4a90e2';
    ctx.lineWidth = 2;
    ctx.strokeRect(room.x - cameraX, room.y - cameraY, room.width, room.height);
    
    // Draw room name
    ctx.fillStyle = '#4a90e2';
    ctx.font = '12px Courier New';
    ctx.fillText(room.name, room.x - cameraX + 10, room.y - cameraY + 20);
}

function drawMazeWalls(cameraX, cameraY) {
    ctx.fillStyle = '#666666';
    for (let wall of mazeWalls) {
        if (wall.room === player.room) {
            ctx.fillRect(wall.x - cameraX, wall.y - cameraY, wall.width, wall.height);
            ctx.strokeStyle = '#555555';
            ctx.lineWidth = 1;
            ctx.strokeRect(wall.x - cameraX, wall.y - cameraY, wall.width, wall.height);
        }
    }
}

function drawGates(cameraX, cameraY) {
    for (let gate of gates) {
        if (gate.room === player.room) {
            if (gate.open) {
                ctx.fillStyle = 'rgba(139, 69, 19, 0.3)';
            } else {
                ctx.fillStyle = gate.color;
            }
            ctx.fillRect(gate.x - cameraX, gate.y - cameraY, gate.width, gate.height);
            ctx.strokeStyle = '#8b4513';
            ctx.strokeRect(gate.x - cameraX, gate.y - cameraY, gate.width, gate.height);
        }
    }
}

function drawObjects(cameraX, cameraY) {
    for (let obj of objects) {
        if (!obj.collected && obj.room === player.room) {
            ctx.fillStyle = obj.color;
            if (obj.type === 'key') {
                ctx.fillRect(obj.x - cameraX - 5, obj.y - cameraY - 10, 10, 20);
                ctx.fillRect(obj.x - cameraX - 8, obj.y - cameraY - 12, 16, 4);
            } else if (obj.type === 'sword') {
                ctx.fillRect(obj.x - cameraX - 2, obj.y - cameraY - 15, 4, 30);
                ctx.fillRect(obj.x - cameraX - 8, obj.y - cameraY - 15, 16, 4);
            } else if (obj.type === 'chalice') {
                ctx.beginPath();
                ctx.arc(obj.x - cameraX, obj.y - cameraY, 8, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillRect(obj.x - cameraX - 6, obj.y - cameraY + 8, 12, 4);
            } else if (obj.type === 'bridge') {
                ctx.fillRect(obj.x - cameraX - 15, obj.y - cameraY - 3, 30, 6);
            }
        }
    }
}

function drawEnemies(cameraX, cameraY) {
    for (let enemy of enemies) {
        if (enemy.room === player.room) {
            const enemySize = enemy.type === 'dragon' ? ENEMY_SIZE * 2 : ENEMY_SIZE;
            const enemyX = enemy.x - cameraX;
            const enemyY = enemy.y - cameraY;
            
            // Draw enemy
            ctx.fillStyle = enemy.color;
            if (enemy.type === 'bat') {
                ctx.fillRect(enemyX - ENEMY_SIZE/2, enemyY - ENEMY_SIZE/2, ENEMY_SIZE, ENEMY_SIZE);
            } else if (enemy.type === 'dragon') {
                ctx.fillRect(enemyX - ENEMY_SIZE, enemyY - ENEMY_SIZE, ENEMY_SIZE * 2, ENEMY_SIZE * 2);
            }
            
            // Draw health bar
            const maxHealth = enemy.maxHealth || enemy.health;
            const healthBarWidth = 30;
            const healthBarHeight = 4;
            const healthBarX = enemyX - healthBarWidth / 2;
            const healthBarY = enemyY - enemySize - 10;
            
            // Background (red)
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(healthBarX, healthBarY, healthBarWidth, healthBarHeight);
            
            // Health (green)
            const healthPercent = enemy.health / maxHealth;
            ctx.fillStyle = '#00ff00';
            ctx.fillRect(healthBarX, healthBarY, healthBarWidth * healthPercent, healthBarHeight);
            
            // Border
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 1;
            ctx.strokeRect(healthBarX, healthBarY, healthBarWidth, healthBarHeight);
        }
    }
}

function drawPlayer(cameraX, cameraY) {
    const playerX = player.x - cameraX;
    const playerY = player.y - cameraY;
    
    // Draw melee range circle (matches attack range of 40)
    if (player.inventory.includes('sword')) {
        ctx.strokeStyle = 'rgba(255, 255, 0, 0.6)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]); // Dashed line for better visibility
        ctx.beginPath();
        ctx.arc(playerX, playerY, 40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]); // Reset line dash
        
        // Fill with semi-transparent yellow
        ctx.fillStyle = 'rgba(255, 255, 0, 0.15)';
        ctx.beginPath();
        ctx.arc(playerX, playerY, 40, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Draw player
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(playerX - PLAYER_SIZE/2, playerY - PLAYER_SIZE/2, PLAYER_SIZE, PLAYER_SIZE);
    ctx.strokeStyle = '#00cc00';
    ctx.lineWidth = 1;
    ctx.strokeRect(playerX - PLAYER_SIZE/2, playerY - PLAYER_SIZE/2, PLAYER_SIZE, PLAYER_SIZE);
    
    // Draw player health bar
    const healthBarWidth = 40;
    const healthBarHeight = 6;
    const healthBarX = playerX - healthBarWidth / 2;
    const healthBarY = playerY - PLAYER_SIZE - 15;
    
    // Background (red)
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(healthBarX, healthBarY, healthBarWidth, healthBarHeight);
    
    // Health (green)
    const healthPercent = player.health / player.maxHealth;
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(healthBarX, healthBarY, healthBarWidth * healthPercent, healthBarHeight);
    
    // Border
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.strokeRect(healthBarX, healthBarY, healthBarWidth, healthBarHeight);
    
    // Health text
    ctx.fillStyle = '#ffffff';
    ctx.font = '10px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText(`${player.health}/${player.maxHealth}`, playerX, healthBarY - 2);
    ctx.textAlign = 'left'; // Reset alignment
}

// Input handling
const keys = {};

document.addEventListener('keydown', (e) => {
    keys[e.key.toLowerCase()] = true;
    
    // Try to open gate with spacebar
    if (e.key === ' ') {
        e.preventDefault();
        tryOpenGate();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
});

// Click to attack enemies
canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    attackEnemyAtPosition(clickX, clickY);
});

// Camera system to follow player
let camera = {
    x: 0,
    y: 0
};

function updateCamera() {
    const room = rooms[player.room];
    camera.x = room.x;
    camera.y = room.y;
}

// Game loop
function gameLoop() {
    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update player room
    player.room = getCurrentRoom();
    updateCamera();
    
    // Handle movement
    let newX = player.x;
    let newY = player.y;
    const speed = 3;
    
    if (keys['arrowleft'] || keys['a']) {
        newX -= speed;
    }
    if (keys['arrowright'] || keys['d']) {
        newX += speed;
    }
    if (keys['arrowup'] || keys['w']) {
        newY -= speed;
    }
    if (keys['arrowdown'] || keys['s']) {
        newY += speed;
    }
    
    // Apply movement if no collision
    if (!checkWallCollision(newX, player.y)) {
        player.x = newX;
    }
    if (!checkWallCollision(player.x, newY)) {
        player.y = newY;
    }
    
    // Update enemies
    updateEnemies();
    
    // Check collisions
    checkObjectCollision();
    checkEnemyCollision();
    
    if (!checkWin()) {
        // Draw current room with camera offset
        const currentRoom = rooms[player.room];
        
        drawRoom(currentRoom, camera.x, camera.y);
        drawMazeWalls(camera.x, camera.y);
        drawGates(camera.x, camera.y);
        drawObjects(camera.x, camera.y);
        drawEnemies(camera.x, camera.y);
        drawPlayer(camera.x, camera.y);
    } else {
        // Draw win screen
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#ffd700';
        ctx.font = '48px Courier New';
        ctx.textAlign = 'center';
        ctx.fillText('YOU WIN!', canvas.width / 2, canvas.height / 2);
        ctx.font = '24px Courier New';
        ctx.fillText('You returned the Enchanted Chalice!', canvas.width / 2, canvas.height / 2 + 50);
    }
    
    requestAnimationFrame(gameLoop);
}

// Initialize game
initObjects();
initGates();
initEnemies();
initMazeWalls();
updateInventory();
gameLoop();
