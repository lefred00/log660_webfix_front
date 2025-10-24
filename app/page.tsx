import NavBar from "@/app/nav-bar/page";

export default function Home() {
    return (
        <main className="min-h-svh flex flex-col">
            <div className="flex-1 p-8">
                <h1 className="text-2xl mb-4">Catalogue de films</h1>
                <p>Bienvenue ! Ici, tu pourras louer le film que tu veux.</p>
            </div>
        </main>
    );
}
