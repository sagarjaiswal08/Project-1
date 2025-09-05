// Optional: redirect root to showSchools for convenience
export default function Home() { return null; }
export async function getServerSideProps() {
  return { redirect: { destination: '/showSchools', permanent: false } };
}
