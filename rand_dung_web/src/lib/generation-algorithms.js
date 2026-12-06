export const GENERATION_ALGORITHMS = [
    {
        id: "random_walk",
        name: "Random Walk",
        description: "Carve passages by taking a series of random straight tunnels.",
        fields: [
            { name: "grid_width", label: "Grid width", min: 2, max: 200, defaultValue: 50 },
            { name: "grid_height", label: "Grid height", min: 2, max: 200, defaultValue: 30 },
            { name: "max_tunnels", label: "Max tunnels", min: 1, max: 500, defaultValue: 80 },
            { name: "max_tunnel_length", label: "Max tunnel length", min: 1, max: 200, defaultValue: 20 },
        ],
    },
    {
        id: "cellular_automata",
        name: "Cellular Automata",
        aliases: ["Cellular Automata Cave"],
        description: "Create a cave by smoothing random walls and keeping the largest open region.",
        fields: [
            { name: "grid_width", label: "Grid width", min: 2, max: 200, defaultValue: 50 },
            { name: "grid_height", label: "Grid height", min: 2, max: 200, defaultValue: 30 },
            { name: "wall_chance", label: "Initial wall chance (%)", min: 0, max: 100, defaultValue: 45 },
            { name: "smoothing_iterations", label: "Smoothing passes", min: 0, max: 10, defaultValue: 5 },
        ],
    },
    {
        id: "bsp",
        name: "BSP Rooms and Corridors",
        aliases: ["BSP", "Binary Space Partition", "Binary Space Partitioning"],
        description: "Split the map into sections, place a room in each section, and connect the rooms.",
        fields: [
            { name: "grid_width", label: "Grid width", min: 2, max: 200, defaultValue: 50 },
            { name: "grid_height", label: "Grid height", min: 2, max: 200, defaultValue: 30 },
            { name: "min_leaf_size", label: "Minimum section size", min: 4, max: 50, defaultValue: 8 },
            { name: "max_depth", label: "Maximum split depth", min: 0, max: 8, defaultValue: 5 },
            { name: "room_margin", label: "Room margin", min: 0, max: 10, defaultValue: 1 },
        ],
    },
    {
        id: "recursive_backtracker",
        name: "Recursive Backtracker Maze",
        aliases: ["Recursive Backtracker", "Depth First Maze"],
        description: "Carve a maze with randomized depth-first search and optionally add loops.",
        fields: [
            { name: "grid_width", label: "Grid width", min: 2, max: 200, defaultValue: 50 },
            { name: "grid_height", label: "Grid height", min: 2, max: 200, defaultValue: 30 },
            { name: "braid_chance", label: "Extra passage chance (%)", min: 0, max: 100, defaultValue: 8 },
        ],
    },
];

export function normalizeGenerationType(value) {
    return typeof value === "string"
        ? value.trim().toLowerCase().replace(/[-_]+/g, " ")
        : "";
}

export function getGenerationAlgorithm(generationTypeId, generationType) {
    const candidates = [generationTypeId, generationType?.name, generationType?.algorithm]
        .map(normalizeGenerationType)
        .filter(Boolean);

    return GENERATION_ALGORITHMS.find((algorithm) => {
        const names = [algorithm.id, algorithm.name, ...(algorithm.aliases ?? [])]
            .map(normalizeGenerationType);
        return candidates.some((candidate) => names.includes(candidate));
    }) ?? null;
}

export function mergeGenerationTypes(storedTypes) {
    const builtInTypes = GENERATION_ALGORITHMS.map((algorithm) => {
        const storedType = storedTypes.find((type) => getGenerationAlgorithm(type.id, type)?.id === algorithm.id);

        return storedType
            ? {
                ...storedType,
                id: storedType.id,
                name: storedType.name ?? algorithm.name,
                description: storedType.description ?? algorithm.description,
            }
            : algorithm;
    });

    return [
        ...builtInTypes,
        ...storedTypes.filter((type) => !getGenerationAlgorithm(type.id, type)),
    ];
}
