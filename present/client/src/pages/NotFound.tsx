import { Link } from "wouter";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-6xl font-bold text-accent">404</h1>
      <p className="text-2xl mt-4">Страница не найдена</p>
      <p className="text-muted-foreground mt-2">
        К сожалению, мы не смогли найти страницу, которую вы ищете.
      </p>
      <Link href="/">
        <a className="mt-6 px-4 py-2 bg-accent text-accent-foreground rounded hover:opacity-90">
          Вернуться на главную
        </a>
      </Link>
    </div>
  );
};

export default NotFound;
