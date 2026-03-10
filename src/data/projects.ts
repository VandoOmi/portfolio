export interface Project {
	slug: string;
	title: string;
	description: string;
	details: string;
	tags: string[];
	icon: string;
	prio: number;
	repo?: string;
}

export const projects: Project[] = [
	{
		slug: "ibmi-devops",
		title: "Umstellung von IBMi Architektur auf DevOps",
		description: "Im Rahmen meiner Ausbildung bei acadon habe ich ein Projekt umgesetzt, was das Ziel hatte, unsere Sourcen, die auf dem IBMi liegen, in ein Git Repository zu bringen und damit die Vorteile von Git zu nutzen.",
		details: `Im Rahmen meiner Ausbildung bei acadon habe ich ein Projekt umgesetzt, was das Ziel hatte, unsere Sourcen, die auf dem IBMi liegen, in ein Git Repository zu bringen und damit die Vorteile von Git zu nutzen.

Dabei habe ich mich mit verschiedenen Tools und Technologien auseinandergesetzt, um den bestehenden Workflow zu modernisieren und die Vorteile von Versionskontrolle und CI/CD in die IBMi-Welt zu bringen.

Das Ergebnis ist ein moderner Entwicklungsworkflow, der die Zusammenarbeit im Team verbessert und die Qualität des Codes sicherstellt.`,
		tags: ["DevOps", "IBMi", "RDi"],
		icon: "🖥️",
		prio: 1,
	},
	{
		slug: "snake-world",
		title: "Snake World",
		description: "Ein kleines Snake-Spiel mit pygame in Python entwickelt, um die Grundlagen der Spieleentwicklung zu erlernen. Wir haben als Schulprojekt ein einfaches Snake-Game bekommen und wir sollen dieses mit extra Features erweitern.",
		details: `Ein kleines Snake-Spiel mit pygame in Python entwickelt, um die Grundlagen der Spieleentwicklung zu erlernen.

Wir haben als Schulprojekt ein einfaches Snake-Game bekommen und wir sollen dieses mit extra Features erweitern. Dabei habe ich verschiedene Spielmechaniken implementiert und die Grundlagen der Spieleentwicklung mit Python und Pygame erlernt.`,
		tags: ["Python", "Pygame", "Spieleentwicklung"],
		icon: "🐍",
		prio: 2,
		repo: "https://github.com/VandoOmi/Snake_World",
	},
	{
		slug: "snake-world-api",
		title: "Rest Api für Snake World",
		description: "Ich habe zu dem vorigen Projekt eine Rest Api mit Java Spring Boot erstellt, um die Highscores des Spiels zu speichern und abzurufen. So konnte ich meine Kenntnisse in der Backend-Entwicklung und API-Integration vertiefen.",
		details: `Ich habe zu dem vorigen Projekt eine Rest Api mit Java Spring Boot erstellt, um die Highscores des Spiels zu speichern und abzurufen.

So konnte ich meine Kenntnisse in der Backend-Entwicklung und API-Integration vertiefen. Die API bietet Endpunkte zum Speichern und Abrufen von Highscores und ist in einem Docker-Container deployed.`,
		tags: ["Java", "Spring Boot", "REST"],
		icon: "☕",
		prio: 3,
		repo: "https://github.com/VandoOmi/SnakeWorldAPIDocker",
	},
	{
		slug: "bc-tools",
		title: "Anpassung interer BC tools",
		description: "Erweiterung und Anpassung zur Verwaltung von Aufgaben in internem BC der acadon AG.",
		details: `Erweiterung und Anpassung zur Verwaltung von Aufgaben im internen Business Central der acadon AG.

Dabei wurden bestehende Funktionalitäten erweitert und neue Features implementiert, um die internen Arbeitsprozesse zu optimieren.`,
		tags: ["BC AL", "Extension", "API"],
		icon: "📊",
		prio: 4,
	},
].sort((a, b) => a.prio - b.prio);
