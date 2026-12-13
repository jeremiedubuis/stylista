// Each theme has two moods. Three independent sources of inspiration can
// complete the look. Neither the face nor the silhouette contributes.
const jobs=[
 ['Paris en fleurs','Romantique et léger','fleur tendre'],
 ['Nuit à l’Opéra','Un soir de gala','chic nuit'],
 ['Rive gauche','Un air bohème','art soleil'],
 ['Goûter rétro','Le charme vintage','retro tendre'],
 ['Galerie moderne','Graphique et urbain','ville art'],
 ['Bal des jardins','Élégance champêtre','fleur chic'],
 ['Week-end à Nice','Au bord de l’eau','mer libre'],
 ['Soleil levant','Lumière du matin','soleil tendre'],
 ['Minuit à Berlin','Énergie nocturne','nuit ville'],
 ['Café crème','Une pause cosy','retro doux'],
 ['Premier rang','Ose la fantaisie','art retro'],
 ['Étoile de Milan','Glamour éclatant','soleil chic'],
 ['Danse de printemps','Fraîcheur et mouvement','fleur libre'],
 ['Street style','La rue en liberté','ville libre'],
 ['Grand final','Un défilé de rêve','chic art']
]
const moods={
 haut:['fleur tendre retro','nuit chic doux','ville chic','mer retro libre','doux tendre','art chic soleil','fleur retro soleil','doux libre','ville nuit art'],
 bas:['fleur retro tendre','chic nuit fleur','ville chic mer','libre ville doux','nuit ville','libre ville art','mer doux retro','art nuit retro','soleil libre','doux mer libre','mer soleil retro','tendre fleur libre','chic ville','fleur art soleil','mer art doux'],
 couleur:['fleur art','soleil retro','soleil tendre doux','fleur nuit','mer libre','tendre art','chic doux','nuit ville'],
 motif:['chic doux','retro tendre','mer ville','fleur soleil','art libre','nuit art'],
 sac:['','retro tendre','doux libre','nuit chic'],
 cheveux:['','retro tendre','soleil fleur','chic nuit'],
 lunettes:['','retro art','soleil ville','mer libre'],
 chaussures:['doux','fleur tendre','chic retro','libre ville']
}
function inspiration(j,look=state.look){
 const tags=jobs[j][2].split(' ')
 const fits=(type,index)=>tags.some(tag=>moods[type][index].split(' ').includes(tag))
 const [f,b,bc,bp,t,tc,tp,bag,hair,glasses,chain,ears,pin,belt,shoe]=look
 return [
  [fits('haut',t),tops[t]],
  [fits('bas',b),bottoms[b]],
  [fits('couleur',bc)||fits('couleur',tc),'Palette'],
  [fits('motif',bp)||fits('motif',tp),'Tissus'],
  [fits('sac',bag)||fits('cheveux',hair)||fits('lunettes',glasses)||
    (tags.includes('chic')&&chain)||(tags.includes('fleur')&&pin)||
    (tags.includes('ville')&&belt)||(tags.includes('nuit')&&ears),'Accessoires'],
  [fits('chaussures',shoe),footwear[shoe]]
 ].filter(pair=>pair[0]).map(pair=>pair[1])
}
function rating(j){
 const score=Math.min(3,inspiration(j).length)
 return '★'.repeat(score)+'☆'.repeat(3-score)
}
