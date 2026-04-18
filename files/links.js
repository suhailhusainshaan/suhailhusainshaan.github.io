const links = [
    {
        name: "HR One",
        image: "files/img/icons/hrone.png",
        link: "https://app.hrone.cloud/app/request/initiate-on-duty"
    },
    {
        name: "Email",
        image: "files/img/icons/outlook.png",
        link: "https://outlook.office365.com/mail/",
    },
    {
        name: "Plane",
        image: "files/img/icons/plane.png",
        link: "https://app.plane.so/curitics-health/projects/4882b325-285a-421d-8a35-55073497d412/views/2871807a-3a9d-4051-be29-83ace10c2c13/"
    },
    {
        name: "Dev Tools",
        image: "files/img/icons/coder.png",
        subLinks: [
            { name: "S3 Bucket", type: "image", icon: "files/img/icons/aws.png", link: "https://us-west-1.console.aws.amazon.com/s3/buckets?region=us-west-1" },
            { name: "Claude", type: "image", icon: "files/img/icons/claude.png", link: "https://claude.ai/" },
            { name: "ChatGPT", type: "image", icon: "files/img/icons/chatgpt.png", link: "https://chat.openai.com/" },
            { name: "Gemini", type: "image", icon: "files/img/icons/gemini.png", link: "https://gemini.google.com/" },
        ]
    },
    {
        name: "GitHub",
        image: "files/img/icons/github.png",
        subLinks: [
            { name: "RA", type: "icon", icon: "git-pull-request", link: "https://github.com/curiticshealth/Risk-Adjustment/pulls" },
            { name: "CDP CORE", type: "icon", icon: "git-commit", link: "https://github.com/curiticshealth/cdp-services-core/pulls" },
            { name: "CDP UI", type: "icon", icon: "git-merge", link: "https://github.com/curiticshealth/central_data_processor_cdp/pulls" },
            { name: "CM", type: "icon", icon: "code-2", link: "https://github.com/curiticshealth/Care-Management/pulls" },
            { name: "My Git", type: "icon", icon: "activity", link: "https://github.com/suhailhusainshaan?tab=repositories" },
        ]
    },
    {
        name: "RA PORTALS",
        image: "files/img/icons/curitics.png",
        subLinks: [
            { name: "RA Local", type: "icon", icon: "terminal", link: "https://ra" },
            { name: "RA UAT", type: "icon", icon: "home", link: "https://ra-uat.curiticspulse.com/" },
            { name: "RA Prod", type: "icon", icon: "globe", link: "https://ra.curiticspulse.com/" }
        ]
    }
];