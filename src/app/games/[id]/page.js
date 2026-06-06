import GamePageClient from './GamePageClient';

const GamePage = async ({ params }) => {
  const { id } = await params;

  return (
    <GamePageClient id={id}/>
  );
};

export default GamePage;
