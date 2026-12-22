/** Word list for the passphrase generator: short, common, easy to spell. Duplicates are removed on load. */
const raw = `
acorn actor agent alarm album alley amber anchor angel ankle apple apron arch arena arrow artist atlas attic autumn avenue
bacon badge bagel baker balcony ball bamboo banana band banjo bank barn barrel basil basin basket bath beach beacon bean bear beard beaver bed bee beetle bell belt bench berry bicycle bike birch bird biscuit blanket blossom blouse board boat bone bonnet book boot border bottle bowl box bracelet branch brass bread breeze brick bridge broccoli bronze brook broom brush bubble bucket buckle budget buffalo bugle bulb bundle bunny burger bus bush butter button
cabbage cabin cable cactus cake camel camera camp canal candle candy canoe canvas canyon cape captain caravan card cargo carpet carrot cart castle cat cave cedar celery cellar cello cement cereal chain chair chalk cheese cherry chess chest chicken chimney chin circle circus citrus clam clarinet clay cliff clock closet cloud clover coach coast coat cobra cocoa coconut coffee coin collar comet compass cookie copper coral cork corn cotton couch cougar cousin cow crab cradle crane crater crayon cream creek cricket crown crystal cube cup curtain cushion cycle
daisy dance dawn deck deer denim desert desk diamond diary dice dinner dish doctor dog doll dolphin donkey door dove dragon drawer dream dress drill drum duck dune dust
eagle ear earth easel echo eel egg elbow elephant elm ember emerald engine envelope evening
fabric falcon farm feast feather fence fern ferry fiddle field fig finch finger fire fish flag flame flask fleece flint flock flood floor flour flower flute foam fog folder forest fork fossil fountain fox frame freckle fridge frog frost fruit funnel furnace
galaxy gallon garage garden garlic gate gazelle gecko gem ghost giant ginger giraffe glacier glass globe glove glue goat gold golf goose grain grape grass gravel gravy grill grove guitar gull gym
hail hammer hammock hand harbor harp hat hawk hazel heart hedge helmet hen herb heron hill hinge hippo hockey honey hood hook horn horse hotel house hum hut
ice icicle igloo ink insect iris iron island ivory ivy
jacket jaguar jam jar jazz jelly jewel jigsaw joke journey judge juice jungle
kayak kennel ketchup kettle key kingdom kitchen kite kitten kiwi knee knight knot koala
label ladder lagoon lake lamb lamp lantern lawn leaf leather lemon lentil leopard letter lettuce library lily lime linen lion lizard lobster lock locket lodge log lotus lunch lynx
magnet mango map maple marble market mask meadow medal melon mint mirror mitten moat monkey moon moose morning moss moth motor mountain mouse muffin mule museum mushroom music mustard
napkin nature neck necklace needle nest net nickel night noodle north nose notebook novel nugget nurse nut
oak oasis oat ocean octopus office olive onion orange orbit orchard orchid ostrich otter oval oven owl oyster
paddle page paint palace palm pancake panda panel panther papaya paper parade parrot parsley pasta pastry path patio peach peacock peanut pear pearl pebble pedal pelican pencil penguin pepper phone photo piano pickle picnic pig pigeon pillow pilot pine pipe pirate pizza planet plank plant plate plum pocket poem pond pony poppy porch portrait postcard potato powder prairie prism pudding puffin pumpkin puppet puppy purple puzzle pyramid
quail quarry quartz queen quilt quiver
rabbit raccoon radar radio radish raft rain raisin ranch raven recipe reef ribbon rice ring river road robin robot rock rocket roof room root rope rose ruby rug ruler
saddle safari sail salad salmon salt sand sandal satin sauce scarf school scooter seal season seed shadow shark sheep shelf shell shield ship shirt shoe shore shovel shrimp silk silver singer siren skate sketch ski skirt sky sled sleeve slipper snail snow soap soccer sock sofa soil soup spark sparrow spice spider spinach spiral sponge spoon spring spruce square squid stable stamp star statue steam steel stew stone stork storm stove straw stream street sugar suitcase summer sunset swan sweater swing sword syrup
table tablet tailor tango tea teapot temple tennis tent thimble thistle thread throne thumb thunder ticket tiger tile timber toast tomato torch tortoise towel tower town toy tractor trail train tray treasure tree triangle trophy trout truck trumpet trunk tulip tuna tunnel turkey turnip turtle twig
umbrella uncle uniform valley van vanilla vase velvet vest village vine vineyard violet violin volcano voyage
waffle wagon wallet walnut walrus water wave wax weasel web wedge whale wheat wheel whisker whistle willow window winter wizard wolf wood wool wren wrist yacht yard yarn yogurt zebra zero zipper
`;
export const PASSPHRASE_WORDS = [...new Set(raw.trim().split(/\s+/))];
