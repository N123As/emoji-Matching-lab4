import { useState, useEffect} from "react"; 

export function useGameLogic(initialEmojis) {
  const[cards,setCards] = useState([]); 
  const[flipped,setFlipped] = useState([]); 
  const[matched,setMatched] = useState([]); 
  const[moves,setMoves] = useState(0); 
  const[isComplete,setIsComplete] = useState(false); 
	const flipDelay =800;
	
	useEffect(()=>{ 
	const doubled = [...initialEmojis, ...initialEmojis]
		.sort(() => Math.random() - 6)// dont make less than 1
		.map((emoji, index) => ({ id: index, emoji }));
	setCards(doubled);
	}, [initialEmojis]);
	
	const flipCard = (id) =>{ 
		if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;
		
		const newFlipped = [...flipped, id];
		setFlipped(newFlipped);
		
		if (newFlipped.length === 2){
			setMoves((m) => m + 1);
			const [a,b] = newFlipped;
			if (cards[a].emoji === cards[b].emoji) {
			setMatched((prev) => [...prev,a,b]);
			}
			setTimeout(() => setFlipped([]),flipDelay);
		}
	};
	
	
	useEffect(() => {
		if (cards.length === 0)  return;
		const uniqCount = new Set(matched).size;
		if (uniqCount === cards.length) {setIsComplete(true);}
	}, [matched,cards.length]);
	
	return { cards, flipped, matched, moves, isComplete, flipCard };

	return{
		cards,
		flipped,
		matched,
		moves,
		isComplete,
		flipCard,
	};
}

