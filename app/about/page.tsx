export default function About() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black">
        <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
          About Glitool
        </h1>
        <p className="text-lg text-gray-700 dark:text-zinc-200">
          Glitool is a powerful tool designed to enhance your workflow by integrating seamlessly with your existing tools and processes. Whether you are a developer, designer, or product manager, Glitool offers a set of features tailored to meet your needs and help you achieve your goals more efficiently.
        </p>
      </main>
    </div>
  );
}
