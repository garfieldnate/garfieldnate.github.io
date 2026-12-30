export interface Slide {
    src: string
    alt: string
    // 'video' slides are muted, looping mp4s; 'image' slides are plain images
    type: 'image' | 'video'
    poster?: string
}

export interface Project {
    // The image should have dimensions about 3:2
    img_src: string
    img_alt: string
    // Optional slideshow shown instead of the single image. img_src/img_alt then describe the first slide.
    slides?: Slide[]
    // Phone-shaped (9:19.5) slides instead of 3:2
    portrait?: boolean
    // todo: rename to img_copyright
    copyright?: string
    name: string
    // Year span shown after the name, e.g. '2015–2016' or '2022–present'
    years?: string
    description: string
    repo?: string | null
    // Shown in place of the View Source link, e.g. "Source coming soon"
    repo_note?: string
    license?: string
}

export const professionalProjects: Project[] = [
    {
        name: 'Nonsense',
        years: '2022–present',
        description:
            'Nonsense teaches languages through scenes from movies and TV. My work has primarily been on the backend systems as well as on the linguistic data that powers the experience: parsing, tagging and illuminating phrase meanings; transliterating 20+ languages in learner-friendly manner; creating a mobile-performant speech model for our speaking exercises and dubbing experience; notifications, experimentation architecture, and more.',
        img_src: '/assets/portfolio/ja-explanation-idiom-02.png',
        img_alt: 'The Nonsense app explaining the Japanese idiom いい加減にしろ, That\'s enough, with its literal meaning',
        portrait: true,
        slides: [
            { type: 'video', src: '/assets/portfolio/ja-explanation-idiom-02.mp4', poster: '/assets/portfolio/ja-explanation-idiom-02.png', alt: 'An explanation bubble for the Japanese idiom いい加減にしろ, That\'s enough, with its literal meaning, Do it to a proper degree, and the word いい加減 it comes from' },
            { type: 'image', src: '/assets/portfolio/ja-explanation-bubble-word-origin-01.png', alt: 'An explanation bubble for the Japanese word だろ, showing that it comes from である' },
            { type: 'image', src: '/assets/portfolio/ja-word-highlight-playback-01.png', alt: 'A movie line playing with the current Japanese word, たまらない, highlighted' },
            { type: 'image', src: '/assets/portfolio/ja-dubbing-take-karaoke-01.png', alt: 'A dubbing take in progress: Japanese words fall toward the timing line' },
            { type: 'image', src: '/assets/portfolio/ja-dubbing-take-good-02.png', alt: 'A dubbing take rated Good!' },
            { type: 'image', src: '/assets/portfolio/ko-romanization-highlight-01.png', alt: 'A Korean line with romanization under each word and the current word highlighted' },
            { type: 'image', src: '/assets/portfolio/hi-romanization-highlight-01.png', alt: 'A Hindi line with romanization under each word and the current word highlighted' },
            { type: 'image', src: '/assets/portfolio/ko-explanation-split-expression-01.png', alt: 'An explanation of the Korean split expression 포기…해, give up' },
            { type: 'image', src: '/assets/portfolio/fa-home-learning-path-01.png', alt: 'The home screen with a Persian learning path' },
        ],
        repo: ''
    },
    {
        name: 'Soar cognitive architecture',
        years: '2022–2025',
        description:
            'Soar is a general cognitive architecture with a long and venerable history. I maintained and improved it while working with researchers at the Center for Integrated Cognition. This included four releases with everything from kernel bug fixes to basic quality of life improvements and build tooling modernization. Along the way I rebuilt much of <a href="https://github.com/SoarGroup/VisualSoar">VisualSoar</a>, the IDE for writing Soar agents, and wrote a new <a href="https://github.com/SoarGroup/JavaSVSViewer">3D SVS Viewer</a> for inspecting Soar\'s spatial scene understanding. I am also the author of <a href="https://github.com/garfieldnate/Sublime-Soar-Tools">Sublime Soar Tools</a>.',
        img_src: '/assets/portfolio/Soar_logo.png',
        img_alt: 'The Soar logo',
        slides: [
            { type: 'video', src: '/assets/portfolio/soar-1-thor-kitchen.mp4', alt: 'A Soar-controlled robot moving around an AI2-THOR kitchen' },
            { type: 'video', src: '/assets/portfolio/soar-2-svs-viewer.mp4', alt: 'JavaSVSViewer showing the kitchen scene as the agent perceives it' },
            { type: 'video', src: '/assets/portfolio/soar-3-visualsoar-feedback.mp4', alt: 'The VisualSoar feedback pane reporting problems in an agent' },
            { type: 'video', src: '/assets/portfolio/soar-4-debugger.mp4', alt: 'The Soar debugger collapsing a trace' },
            { type: 'image', src: '/assets/portfolio/Soar_logo.png', alt: 'The Soar logo' },
        ],
        repo: 'https://github.com/SoarGroup/Soar'
    },
    {
        name: 'trivago Exposure Algorithms',
        years: '2016–2022',
        description:
            'As a Java developer and later engineering lead at <a href="https://www.trivago.com">trivago</a>, my team was responsible for the advertiser auction and hotel ranking for all searches. Our service ran billions of auctions daily, carefully optimizing trivago\'s revenue while balancing the interests of users, advertisers, and our company.',
        img_src: '/assets/portfolio/trivago_exposure.png',
        img_alt:
            'Screenshot of trivago.com showing the hotel results and advertised prices on each hotel',
        repo: ''
    },
    {
        name: 'Japanese Segmenter',
        years: '', // ✍️ Nathan: when was the segmenter? (client work; not on the résumé)
        description:
            "Japanese text has no spaces, and being confronted by a wall of text can be really intimidating for learners. For my client's product, I used my extensive knowledge of Japanese grammar to write a segmenter that outputs recognizable words. The result is simpler for learners to digest and understand, improving the product experience.",
        img_src: '/assets/portfolio/ja_segmenting.jpg',
        img_alt:
            'A page of Japanese text, shown with and without highlighting of individual words',
        repo: null
    },
    {
        name: 'Car Navigation Assistant',
        years: '2015–2016',
        description:
            'I built an NLU agent used in Japanese cars sold in the US. The agent would respond to spoken commands such as, "take me to John\'s house" and "where can I buy a Coke?".',
        img_src: '/assets/portfolio/car_navi.jpg',
        img_alt: 'A car navigation screen',
        repo: ''
    },
    {
        name: 'Japanese ⇄ Turkish Machine Translation System',
        years: '2015–2016',
        description:
            'I built a custom translation system used in a Japanese rubber factory located in Turkey. The system handled the complex morphology of Turkish better than other state-of-the-art translation systems.',
        img_src: '/assets/portfolio/tire_factory.jpg',
        img_alt:
            'A freshly formed tire coming out of a factory machine, still steaming',
        repo: ''
    }
]

export const openSourceProjects: Project[] = [
    {
        name: '3-Up',
        years: '2026–present',
        description:
            '3-Up is my WIP SMW level editor written from the ground up in Rust and Dioxus to support blocks, sprites, layer movement, sound/music, and emulator integration.',
        img_src: '/assets/portfolio/3up-logo.png',
        img_alt: 'The 3-Up logo: a white cartoon glove holding up three fingers on a yellow disc with a red ring',
        slides: [
            { type: 'image', src: '/assets/portfolio/3up-logo.png', alt: 'The 3-Up logo: a white cartoon glove holding up three fingers on a yellow disc with a red ring' },
            { type: 'video', src: '/assets/portfolio/3up-main_overworld.mp4', poster: '/assets/portfolio/3up-main_overworld-poster.jpg', alt: 'The main overworld map with the events panel open' },
            { type: 'video', src: '/assets/portfolio/3up-platforms.mp4', poster: '/assets/portfolio/3up-platforms-poster.jpg', alt: 'Panning across a level of floating platforms' },
            { type: 'video', src: '/assets/portfolio/3up-underwater.mp4', poster: '/assets/portfolio/3up-underwater-poster.jpg', alt: 'Panning across an underwater level' },
            { type: 'video', src: '/assets/portfolio/3up-snake_block.mp4', poster: '/assets/portfolio/3up-snake_block-poster.jpg', alt: 'Drawing the path of a snake block through a castle level' },
            { type: 'video', src: '/assets/portfolio/3up-block_viewer.mp4', poster: '/assets/portfolio/3up-block_viewer-poster.jpg', alt: 'The block viewer listing tile types and where they are used' },
            { type: 'video', src: '/assets/portfolio/3up-valley_of_bowser.mp4', poster: '/assets/portfolio/3up-valley_of_bowser-poster.jpg', alt: 'The Valley of Bowser overworld' },
            { type: 'video', src: '/assets/portfolio/3up-plains.mp4', poster: '/assets/portfolio/3up-plains-poster.jpg', alt: 'Panning across a plains level' },
        ],
        // ✍️ Nathan: swap repo_note for the repo link once github.com/garfieldnate/3-up is public
        repo: null,
        repo_note: 'Source coming soon'
    },
    {
        name: 'Kengdic',
        years: '2014–2022',
        description:
            "A 130,000 entry Korean/English dictionary originally created by Joe Speigle. After the author's passing, I located the original data and retrofitted it with QA scripts and automated tests to help clean and validate it. I hope to make it a high quality, full-coverage, living dictionary.",
        img_src: '/assets/portfolio/Middle_Class_in_Joseon.jpeg',
        img_alt:
            "1850's painting of petite burgeoisie Korean men gathering with papers and writing utensils.",
        repo: 'https://github.com/garfieldnate/kengdic'
    },
    {
        name: 'Uniunihan-DB',
        years: '2020–present',
        description:
            "This project started as a method for finding classical Chinese cognates, and morphed into a learners' dictionary of Chinese, Japanese, Korean and Vietnamese.",
        img_src: '/assets/portfolio/ja_chalkboard.jpg',
        img_alt: 'A chalkboard covered in Japanese vocabulary, mostly kanji',
        repo: 'https://github.com/garfieldnate/uniunihan-db'
    },
    {
        name: 'Analogical Modeling Weka Plugin',
        years: '2013–2025',
        description:
            'The state-of-the-art implementation of <a href="https://en.wikipedia.org/wiki/Analogical_modeling">analogical modeling</a>, an exemplar-based machine learning algorithm. Higher-cardinality data is processed in parallel via Java\'s fork/join framework and Monte Carlo simulation.',
        repo: 'https://github.com/garfieldnate/Weka_AnalogicalModeling',
        img_src: '/assets/portfolio/weka_am.png',
        img_alt:
            'A screenshot showing the output of the analogical modeling plugin in the Weka toolkit'
    },
    {
        name: 'Algorithm::AM',
        years: '2013–2024',
        description:
            'A Perl library for <a href="https://en.wikipedia.org/wiki/Analogical_modeling">analogical modeling</a>, an exemplar-based machine learning algorithm. I rewrote the Perl code and modernized the C code of AM::Parallel, fixing tricky bugs and adding complete unit test coverage along the way.',
        repo: 'https://github.com/garfieldnate/Algorithm-AM',
        img_src: '/assets/portfolio/Analogical_modeling_pointer_network.png',
        img_alt:
            'A diagram of pointers between contexts, the central calculation of analogical modeling'
    },
    {
        name: 'Rust Ray Tracer',
        years: '2020–2022',
        description:
            'Following Jamis Buck\'s excellent <a href="http://raytracerchallenge.com/">Ray Tracer Challenge</a>, I wrote a CPU ray tracer with features including soft shadows, texture mapping, and constructive solid geometry.',
        repo: 'https://github.com/garfieldnate/ray_tracer_challenge',
        img_src: '/assets/portfolio/ray_tracer_demo.jpg',
        img_alt:
            'A render of two shiny marbles, one red and one blue, with a reflection of a square light on their surfaces and their fuzzy shadows receding in the background'
    },
    {
        name: 'Tree::BK',
        years: '2014–2015',
        description:
            'Perl module implementing a Burkhard-Keller, or BK tree, a structure for efficiently performing fuzzy searches in a large collection of strings.',
        repo: 'https://github.com/garfieldnate/p5-Tree-BK',
        img_src: '/assets/portfolio/BK_tree.png',
        img_alt:
            'A diagram of a BK tree containing the words wit, with, whit, white, side, wind, sink and lisp'
    },
    {
        name: 'LeXiTron Mac',
        years: '2018–2022',
        description:
            'A distribution of the Thai Government\'s <a href="https://lexitron.nectec.or.th/">LEXiTRON</a> Thai/English dictionary for use on Macintosh computers (three-finger click, dictionary.app, etc.).',
        repo: 'https://github.com/garfieldnate/Lexitron-Mac',
        img_src: '/assets/portfolio/LEXiTRON_Mac.png',
        img_alt:
            '"Apple" spelled in Thai, with one of the letters replaced with the Apple logo'
    }
]
