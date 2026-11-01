/* Song-theme database for the SONGS game in Imposter?!
 * Each theme: { t: theme everyone (except the imposter) sees,
 *               s: example songs — one is picked at random as the imposter's hint }
 *
 * Rules for adding themes:
 *  - keep themes BROAD ("GTA", not "GTA car chase") so people can pick lots of different songs
 *  - hint songs should FIT the theme but not scream it — no song with the theme in its title
 *  - format songs as "Title — Artist"
 */
const SONG_DB = {
  screen: {
    name: "Games, Movies & TV",
    emoji: "🎮",
    themes: [
      { t: "GTA", s: ["Still D.R.E. — Dr. Dre ft. Snoop Dogg", "Gangsta's Paradise — Coolio ft. L.V.", "Hypnotize — The Notorious B.I.G."] },
      { t: "Fast & Furious", s: ["Pump It — The Black Eyed Peas", "Act a Fool — Ludacris", "Low — Flo Rida ft. T-Pain"] },
      { t: "FIFA", s: ["Song 2 — Blur", "Seven Nation Army — The White Stripes", "We Will Rock You — Queen"] },
      { t: "Call of Duty", s: ["Bodies — Drowning Pool", "In the End — Linkin Park", "Monster — Skillet"] },
      { t: "Mario Kart", s: ["Mr. Blue Sky — Electric Light Orchestra", "Don't Stop Me Now — Queen", "Running in the 90s — Max Coveri"] },
      { t: "James Bond", s: ["Feeling Good — Nina Simone", "Bitter Sweet Symphony — The Verve", "Rolling in the Deep — Adele"] },
      { t: "Spider-Man", s: ["Sunflower — Post Malone & Swae Lee", "Hero — Chad Kroeger ft. Josey Scott", "What's Up Danger — Blackway & Black Caviar"] },
      { t: "Batman", s: ["Something in the Way — Nirvana", "Kiss from a Rose — Seal", "In the Air Tonight — Phil Collins"] },
      { t: "Rocky", s: ["Remember the Name — Fort Minor", "Hearts on Fire — John Cafferty", "Burning Heart — Survivor"] },
      { t: "Top Gun", s: ["Kickstart My Heart — Mötley Crüe", "Great Balls of Fire — Jerry Lee Lewis", "Thunderstruck — AC/DC"] },
      { t: "Shrek", s: ["Accidentally in Love — Counting Crows", "Livin' la Vida Loca — Ricky Martin", "Funkytown — Lipps Inc."] },
      { t: "Barbie", s: ["Dance the Night — Dua Lipa", "Super Bass — Nicki Minaj", "Pretty Girl Rock — Keri Hilson"] },
      { t: "Peaky Blinders", s: ["Paint It Black — The Rolling Stones", "Black Betty — Ram Jam", "Bad Moon Rising — Creedence Clearwater Revival"] },
      { t: "Breaking Bad", s: ["Baby Blue — Badfinger", "Crystal Blue Persuasion — Tommy James & the Shondells", "Breaking the Law — Judas Priest"] },
      { t: "Stranger Things", s: ["Should I Stay or Should I Go — The Clash", "Master of Puppets — Metallica", "Running Up That Hill — Kate Bush"] },
      { t: "Euphoria", s: ["Kill Bill — SZA", "Video Games — Lana Del Rey", "Formula — Labrinth"] },
      { t: "The Wolf of Wall Street", s: ["Mo Money Mo Problems — The Notorious B.I.G.", "Mrs. Robinson — The Lemonheads", "Money — Pink Floyd"] },
      { t: "Pirates of the Caribbean", s: ["Wellerman — Nathan Evans", "Sail — AWOLNATION"] },
      { t: "The Hunger Games", s: ["Safe & Sound — Taylor Swift ft. The Civil Wars", "Eyes Open — Taylor Swift", "Run Boy Run — Woodkid"] },
      { t: "Twilight", s: ["Decode — Paramore", "A Thousand Years — Christina Perri", "Eyes on Fire — Blue Foundation"] },
      { t: "The Godfather", s: ["That's Amore — Dean Martin", "Mambo Italiano — Rosemary Clooney", "Volare — Dean Martin"] },
      { t: "A Tarantino movie", s: ["Bang Bang (My Baby Shot Me Down) — Nancy Sinatra", "You Never Can Tell — Chuck Berry", "Stuck in the Middle with You — Stealers Wheel"] }
    ]
  },
  moods: {
    name: "Moods & Feelings",
    emoji: "💭",
    themes: [
      { t: "Heartbreak", s: ["Too Good at Goodbyes — Sam Smith", "The Night We Met — Lord Huron", "Happier — Marshmello & Bastille"] },
      { t: "Revenge", s: ["Cry Me a River — Justin Timberlake", "You Oughta Know — Alanis Morissette", "Gives You Hell — The All-American Rejects"] },
      { t: "Falling in love", s: ["Adore You — Harry Styles", "Electric Love — BØRNS", "Yellow — Coldplay"] },
      { t: "Main character energy", s: ["Levitating — Dua Lipa", "Good as Hell — Lizzo", "Confident — Demi Lovato"] },
      { t: "Villain arc", s: ["Bad Guy — Billie Eilish", "Gangsta — Kehlani", "Centuries — Fall Out Boy"] },
      { t: "Pure rage", s: ["Killing in the Name — Rage Against the Machine", "Break Stuff — Limp Bizkit", "Duality — Slipknot"] },
      { t: "Nostalgia", s: ["Photograph — Nickelback", "Memories — Maroon 5", "Summer of '69 — Bryan Adams"] },
      { t: "Pure happiness", s: ["Good Vibrations — The Beach Boys", "Shut Up and Dance — Walk the Moon", "Walking on Sunshine — Katrina and the Waves"] },
      { t: "3am thoughts", s: ["Somebody That I Used to Know — Gotye ft. Kimbra", "Fake Plastic Trees — Radiohead", "Ivy — Frank Ocean"] },
      { t: "Feeling rich", s: ["Money Trees — Kendrick Lamar ft. Jay Rock", "Bodak Yellow — Cardi B", "Diamonds — Rihanna"] },
      { t: "Motivation", s: ["Can't Hold Us — Macklemore & Ryan Lewis", "Stronger — Kanye West", "Unstoppable — Sia"] },
      { t: "Jealousy", s: ["Mr. Brightside — The Killers", "Somebody Else — The 1975", "Jolene — Dolly Parton"] },
      { t: "Toxic relationship", s: ["Love the Way You Lie — Eminem ft. Rihanna", "Save Your Tears — The Weeknd", "Back to Black — Amy Winehouse"] },
      { t: "Getting over your ex", s: ["Flowers — Miley Cyrus", "thank u, next — Ariana Grande", "New Rules — Dua Lipa"] },
      { t: "Anxiety", s: ["Stressed Out — Twenty One Pilots", "Under Pressure — Queen & David Bowie", "breathin — Ariana Grande"] },
      { t: "Missing someone", s: ["See You Again — Wiz Khalifa ft. Charlie Puth", "Wish You Were Here — Pink Floyd", "Hello — Adele"] },
      { t: "Crying on the dancefloor", s: ["Dancing On My Own — Robyn", "Hey Ya! — OutKast", "Pumped Up Kicks — Foster the People"] },
      { t: "Being petty", s: ["Irreplaceable — Beyoncé", "Sorry Not Sorry — Demi Lovato", "IDGAF — Dua Lipa"] },
      { t: "Good vibes only", s: ["Three Little Birds — Bob Marley & The Wailers", "Lovely Day — Bill Withers", "Electric Feel — MGMT"] }
    ]
  },
  places: {
    name: "Places",
    emoji: "🌍",
    themes: [
      { t: "The gym", s: ["Till I Collapse — Eminem ft. Nate Dogg", "POWER — Kanye West", "X Gon' Give It to Ya — DMX"] },
      { t: "The beach", s: ["Island in the Sun — Weezer", "Margaritaville — Jimmy Buffett", "Surfin' U.S.A. — The Beach Boys"] },
      { t: "The club", s: ["Yeah! — Usher ft. Lil Jon & Ludacris", "One More Time — Daft Punk", "Don't Stop the Music — Rihanna"] },
      { t: "Road trip", s: ["Life Is a Highway — Rascal Flatts", "Fast Car — Tracy Chapman", "Born to Run — Bruce Springsteen"] },
      { t: "Ibiza", s: ["Levels — Avicii", "Don't You Worry Child — Swedish House Mafia", "Titanium — David Guetta ft. Sia"] },
      { t: "Las Vegas", s: ["Luck Be a Lady — Frank Sinatra", "Poker Face — Lady Gaga"] },
      { t: "Miami", s: ["Danza Kuduro — Don Omar & Lucenzo", "Hotel Room Service — Pitbull", "Despacito — Luis Fonsi ft. Daddy Yankee"] },
      { t: "New York", s: ["Juicy — The Notorious B.I.G.", "Shook Ones, Pt. II — Mobb Deep", "Jenny from the Block — Jennifer Lopez"] },
      { t: "Paris", s: ["La Vie en Rose — Édith Piaf", "Non, je ne regrette rien — Édith Piaf", "Alors on danse — Stromae"] },
      { t: "Outer space", s: ["Rocket Man — Elton John", "Starman — David Bowie", "Fly Me to the Moon — Frank Sinatra"] },
      { t: "Elevator", s: ["The Girl from Ipanema — Stan Getz & João Gilberto", "Take Five — The Dave Brubeck Quartet", "Careless Whisper — George Michael"] },
      { t: "Skate park", s: ["All the Small Things — blink-182", "Superman — Goldfinger", "Guerrilla Radio — Rage Against the Machine"] },
      { t: "The desert", s: ["A Horse with No Name — America", "Desert Rose — Sting ft. Cheb Mami", "Hotel California — Eagles"] },
      { t: "The ocean", s: ["Octopus's Garden — The Beatles", "Ocean Eyes — Billie Eilish", "Waves — Mr Probz"] },
      { t: "The countryside", s: ["Take Me Home, Country Roads — John Denver", "Cotton Eye Joe — Rednex", "Achy Breaky Heart — Billy Ray Cyrus"] },
      { t: "Church", s: ["Hallelujah — Jeff Buckley", "Like a Prayer — Madonna", "Oh Happy Day — The Edwin Hawkins Singers"] },
      { t: "Backyard BBQ", s: ["September — Earth, Wind & Fire", "Before I Let Go — Frankie Beverly & Maze", "Love Train — The O'Jays"] },
      { t: "Yacht party", s: ["Rock the Boat — Aaliyah", "Kokomo — The Beach Boys", "Sailing — Christopher Cross"] },
      { t: "High school", s: ["Smells Like Teen Spirit — Nirvana", "Teenage Dirtbag — Wheatus", "Sk8er Boi — Avril Lavigne"] }
    ]
  },
  situations: {
    name: "Situations",
    emoji: "🎬",
    themes: [
      { t: "Walking into the party", s: ["Uptown Funk — Mark Ronson ft. Bruno Mars", "Crazy in Love — Beyoncé ft. Jay-Z", "Bad Romance — Lady Gaga"] },
      { t: "Getting ready to go out", s: ["Starships — Nicki Minaj", "Feel So Close — Calvin Harris"] },
      { t: "Final boss fight", s: ["Duel of the Fates — John Williams", "O Fortuna — Carl Orff", "Through the Fire and Flames — DragonForce"] },
      { t: "Getting arrested", s: ["Bad Boys — Inner Circle", "Locked Up — Akon", "Sound of da Police — KRS-One"] },
      { t: "Wedding", s: ["Perfect — Ed Sheeran", "Thinking Out Loud — Ed Sheeran", "Can't Help Falling in Love — Elvis Presley"] },
      { t: "Funeral", s: ["Tears in Heaven — Eric Clapton", "My Way — Frank Sinatra", "Time to Say Goodbye — Andrea Bocelli & Sarah Brightman"] },
      { t: "First date", s: ["Just the Way You Are — Bruno Mars", "Lover — Taylor Swift", "Kiss Me — Sixpence None the Richer"] },
      { t: "Bank heist", s: ["Smooth Criminal — Michael Jackson", "'03 Bonnie & Clyde — Jay-Z ft. Beyoncé", "Paper Planes — M.I.A."] },
      { t: "Driving at night", s: ["Nightcall — Kavinsky", "Blinding Lights — The Weeknd", "Midnight City — M83"] },
      { t: "Hangover morning", s: ["The Lazy Song — Bruno Mars", "Here Comes the Sun — The Beatles"] },
      { t: "Cleaning the house", s: ["I'm Still Standing — Elton John", "Shake It Off — Taylor Swift", "Dancing in the Moonlight — Toploader"] },
      { t: "Sneaking out", s: ["Teenage Dream — Katy Perry", "Fireflies — Owl City"] },
      { t: "Winning a trophy", s: ["Celebration — Kool & The Gang", "Hall of Fame — The Script ft. will.i.am", "All I Do Is Win — DJ Khaled"] },
      { t: "Payday", s: ["Money, Money, Money — ABBA", "Price Tag — Jessie J ft. B.o.B", "Moneytalks — AC/DC"] },
      { t: "Last song of the night", s: ["Don't Stop Believin' — Journey", "Sweet Caroline — Neil Diamond", "(I've Had) The Time of My Life — Bill Medley & Jennifer Warnes"] },
      { t: "Boxing walkout", s: ["Hells Bells — AC/DC", "Ante Up — M.O.P.", "Enter Sandman — Metallica"] },
      { t: "Car karaoke", s: ["Bohemian Rhapsody — Queen", "Livin' on a Prayer — Bon Jovi", "Wannabe — Spice Girls"] },
      { t: "End of the world", s: ["Mad World — Gary Jules", "Radioactive — Imagine Dragons", "Seven Devils — Florence + The Machine"] },
      { t: "Quitting your job", s: ["Freedom! '90 — George Michael", "Break Free — Ariana Grande ft. Zedd", "Hit the Road Jack — Ray Charles"] }
    ]
  },
  eras: {
    name: "Eras & Genres",
    emoji: "📻",
    themes: [
      { t: "The 80s", s: ["Take On Me — a-ha", "Billie Jean — Michael Jackson", "Sweet Child O' Mine — Guns N' Roses"] },
      { t: "The 90s", s: ["No Scrubs — TLC", "...Baby One More Time — Britney Spears", "MMMBop — Hanson"] },
      { t: "The 2000s", s: ["Hips Don't Lie — Shakira ft. Wyclef Jean", "Hot in Herre — Nelly", "Since U Been Gone — Kelly Clarkson"] },
      { t: "The 2010s", s: ["Call Me Maybe — Carly Rae Jepsen", "Dynamite — Taio Cruz", "Happy — Pharrell Williams"] },
      { t: "Disco", s: ["Stayin' Alive — Bee Gees", "Le Freak — Chic", "I Will Survive — Gloria Gaynor"] },
      { t: "Emo phase", s: ["Welcome to the Black Parade — My Chemical Romance", "Misery Business — Paramore", "I Write Sins Not Tragedies — Panic! at the Disco"] },
      { t: "Old school hip hop", s: ["Rapper's Delight — The Sugarhill Gang", "C.R.E.A.M. — Wu-Tang Clan", "Gin and Juice — Snoop Dogg"] },
      { t: "Rock legends", s: ["Stairway to Heaven — Led Zeppelin", "Back in Black — AC/DC", "Paranoid — Black Sabbath"] },
      { t: "Boy bands", s: ["I Want It That Way — Backstreet Boys", "What Makes You Beautiful — One Direction", "Bye Bye Bye — *NSYNC"] },
      { t: "Eurovision", s: ["Euphoria — Loreen", "Waterloo — ABBA", "Zitti e buoni — Måneskin"] },
      { t: "Reggaeton", s: ["Gasolina — Daddy Yankee", "Tití Me Preguntó — Bad Bunny", "Mi Gente — J Balvin & Willy William"] },
      { t: "Reggae", s: ["Could You Be Loved — Bob Marley & The Wailers", "Red Red Wine — UB40", "Here Comes the Hotstepper — Ini Kamoze"] },
      { t: "Rave", s: ["Children — Robert Miles", "Sandstorm — Darude", "Insomnia — Faithless"] },
      { t: "One-hit wonders", s: ["Macarena — Los del Río", "Mambo No. 5 — Lou Bega", "Tubthumping — Chumbawamba"] },
      { t: "TikTok viral", s: ["Old Town Road — Lil Nas X", "Savage Love — Jawsh 685 & Jason Derulo", "Say So — Doja Cat"] },
      { t: "Dad's car playlist", s: ["Sultans of Swing — Dire Straits", "Go Your Own Way — Fleetwood Mac", "More Than a Feeling — Boston"] },
      { t: "Musicals", s: ["The Greatest Show — Hugh Jackman", "Summer Nights — John Travolta & Olivia Newton-John", "Defying Gravity — Idina Menzel"] },
      { t: "Anime", s: ["Gurenge — LiSA", "Unravel — TK from Ling tosite sigure", "Blue Bird — Ikimono-gakari"] },
      { t: "Grandma's playlist", s: ["What a Wonderful World — Louis Armstrong", "Dream a Little Dream of Me — The Mamas & the Papas", "Unchained Melody — The Righteous Brothers"] },
      { t: "K-pop", s: ["Dynamite — BTS", "DDU-DU DDU-DU — BLACKPINK", "Gangnam Style — PSY"] }
    ]
  },
  characters: {
    name: "Characters",
    emoji: "🦹",
    themes: [
      { t: "Superhero", s: ["Holding Out for a Hero — Bonnie Tyler", "Immortals — Fall Out Boy", "Believer — Imagine Dragons"] },
      { t: "Cowboy", s: ["Ghost Riders in the Sky — Johnny Cash", "Wanted Dead or Alive — Bon Jovi", "Texas Hold 'Em — Beyoncé"] },
      { t: "Robot", s: ["Harder, Better, Faster, Stronger — Daft Punk", "Computer Love — Kraftwerk", "Mr. Roboto — Styx"] },
      { t: "Girlboss", s: ["Run the World (Girls) — Beyoncé", "Survivor — Destiny's Child", "Woman — Doja Cat"] },
      { t: "Mean girl", s: ["Material Girl — Madonna", "bad idea right? — Olivia Rodrigo", "Look What You Made Me Do — Taylor Swift"] },
      { t: "Horror movie killer", s: ["Psycho Killer — Talking Heads", "bury a friend — Billie Eilish", "Maxwell's Silver Hammer — The Beatles"] },
      { t: "Detective", s: ["Who Are You — The Who", "I Heard It Through the Grapevine — Marvin Gaye", "Private Eyes — Daryl Hall & John Oates"] },
      { t: "Rapper on the come up", s: ["Started from the Bottom — Drake", "Lose Yourself — Eminem", "Hustlin' — Rick Ross"] },
      { t: "Hopeless romantic", s: ["Love On Top — Beyoncé", "Make You Feel My Love — Adele", "Lovesong — The Cure"] },
      { t: "Gold digger", s: ["Bills, Bills, Bills — Destiny's Child", "Diamonds Are a Girl's Best Friend — Marilyn Monroe", "Rich Girl — Gwen Stefani ft. Eve"] },
      { t: "Party animal", s: ["Party Rock Anthem — LMFAO", "Turn Down for What — DJ Snake & Lil Jon"] },
      { t: "Hippie", s: ["Imagine — John Lennon", "San Francisco — Scott McKenzie", "California Dreamin' — The Mamas & the Papas"] },
      { t: "Loner", s: ["Boulevard of Broken Dreams — Green Day", "Creep — Radiohead", "Loser — Beck"] },
      { t: "Bad boy", s: ["Bad to the Bone — George Thorogood & The Destroyers", "Rebel Yell — Billy Idol", "Born to Be Wild — Steppenwolf"] },
      { t: "Stalker", s: ["Every Breath You Take — The Police", "Somebody's Watching Me — Rockwell", "One Way or Another — Blondie"] },
      { t: "Princess", s: ["Love Story — Taylor Swift", "Fairytale — Alexander Rybak"] },
      { t: "Dad", s: ["Cat's in the Cradle — Harry Chapin", "My Girl — The Temptations", "Just the Two of Us — Grover Washington Jr. ft. Bill Withers"] }
    ]
  },
  holidays: {
    name: "Holidays & Seasons",
    emoji: "🎉",
    themes: [
      { t: "Christmas", s: ["Let It Snow! Let It Snow! Let It Snow! — Dean Martin", "Fairytale of New York — The Pogues ft. Kirsty MacColl", "Underneath the Tree — Kelly Clarkson"] },
      { t: "Halloween", s: ["Thriller — Michael Jackson", "Ghostbusters — Ray Parker Jr.", "Disturbia — Rihanna"] },
      { t: "Summer", s: ["Summertime — DJ Jazzy Jeff & The Fresh Prince", "California Gurls — Katy Perry ft. Snoop Dogg", "Watermelon Sugar — Harry Styles"] },
      { t: "New Year's Eve", s: ["Firework — Katy Perry", "1999 — Prince", "I Gotta Feeling — The Black Eyed Peas"] },
      { t: "Valentine's Day", s: ["At Last — Etta James", "Love on the Brain — Rihanna", "Lovefool — The Cardigans"] },
      { t: "Birthday", s: ["In da Club — 50 Cent", "22 — Taylor Swift"] },
      { t: "Spring break", s: ["Pon de Replay — Rihanna", "Wild Ones — Flo Rida ft. Sia", "We Can't Stop — Miley Cyrus"] },
      { t: "Rainy day", s: ["Riders on the Storm — The Doors", "November Rain — Guns N' Roses", "Everybody Hurts — R.E.M."] },
      { t: "Monday morning", s: ["Wake Me Up — Avicii", "9 to 5 — Dolly Parton", "Work — Rihanna ft. Drake"] },
      { t: "Graduation", s: ["Good Riddance (Time of Your Life) — Green Day", "Forever Young — Alphaville", "Don't You (Forget About Me) — Simple Minds"] },
      { t: "Music festival", s: ["Sweet Disposition — The Temper Trap", "Kids — MGMT", "Young Folks — Peter Bjorn and John"] },
      { t: "Campfire", s: ["Wonderwall — Oasis", "Riptide — Vance Joy", "Hey There Delilah — Plain White T's"] },
      { t: "Lazy Sunday", s: ["Banana Pancakes — Jack Johnson", "Put Your Records On — Corinne Bailey Rae", "Best Part — Daniel Caesar ft. H.E.R."] },
      { t: "Sleepover", s: ["Girls Just Want to Have Fun — Cyndi Lauper", "Party in the U.S.A. — Miley Cyrus"] },
      { t: "Ski trip", s: ["Ice Ice Baby — Vanilla Ice", "Cold as Ice — Foreigner"] },
      { t: "World Cup", s: ["Wavin' Flag — K'naan", "Waka Waka (This Time for Africa) — Shakira"] }
    ]
  },
  spicy: {
    name: "18+ Spicy",
    emoji: "🌶️",
    themes: [
      { t: "Strip club", s: ["Pour It Up — Rihanna", "Pony — Ginuwine", "Dance for You — Beyoncé"] },
      { t: "Getting high", s: ["Young, Wild & Free — Snoop Dogg & Wiz Khalifa", "Purple Haze — Jimi Hendrix", "Mary Jane — Rick James"] },
      { t: "Hookup", s: ["Talk Dirty — Jason Derulo ft. 2 Chainz", "Wild Thoughts — DJ Khaled ft. Rihanna", "Don't Cha — The Pussycat Dolls"] },
      { t: "Walk of shame", s: ["Last Friday Night (T.G.I.F.) — Katy Perry", "Tik Tok — Kesha"] },
      { t: "Drunk texting your ex", s: ["Do I Wanna Know? — Arctic Monkeys", "Hotline Bling — Drake", "Sorry — Justin Bieber"] },
      { t: "Bedroom playlist", s: ["Earned It — The Weeknd", "Pillowtalk — ZAYN", "Let's Get It On — Marvin Gaye"] },
      { t: "Cheating", s: ["It Wasn't Me — Shaggy ft. Rikrok", "Before He Cheats — Carrie Underwood", "Confessions Part II — Usher"] },
      { t: "Booty call", s: ["Late Night Talking — Harry Styles", "Love Me Harder — Ariana Grande & The Weeknd"] },
      { t: "Getting wasted", s: ["Shots — LMFAO ft. Lil Jon", "Tequila — The Champs", "Cheap Thrills — Sia"] },
      { t: "After party", s: ["The Hills — The Weeknd", "SICKO MODE — Travis Scott", "Can't Feel My Face — The Weeknd"] },
      { t: "Thirst trap", s: ["Anaconda — Nicki Minaj", "Body — Megan Thee Stallion", "Bootylicious — Destiny's Child"] },
      { t: "Situationship", s: ["boyfriend — Ariana Grande & Social House", "Snooze — SZA"] },
      { t: "Twerking", s: ["Back That Azz Up — Juvenile", "Get Low — Lil Jon & The East Side Boyz", "WAP — Cardi B ft. Megan Thee Stallion"] },
      { t: "Bachelorette party", s: ["Man! I Feel Like a Woman! — Shania Twain", "Single Ladies (Put a Ring on It) — Beyoncé", "Dancing Queen — ABBA"] },
      { t: "F*ckboy", s: ["Womanizer — Britney Spears", "Love Yourself — Justin Bieber"] },
      { t: "Trap house", s: ["Trap Queen — Fetty Wap", "Mask Off — Future", "Bad and Boujee — Migos ft. Lil Uzi Vert"] }
    ]
  }
};
