<script setup lang="ts">
import BlogArticle from '@/components/BlogArticle.vue'
import { gamesAreTheNewBooks } from '@/data/blog'
import MouseGame from './MouseGame.vue'
</script>

<template>
  <BlogArticle :post="gamesAreTheNewBooks" v-slot="{ language }">
    <template v-if="language === 'en'">
      <p>
        Years ago, when I was a librarian in Moscow, I used to argue with my colleagues that sooner
        or later video games would take the place of books. Well, maybe not <em>all</em> books. I
        meant the ones we read for pleasure. Art, entertainment, all that.
      </p>
      <p>Books did have one enormous advantage, though.</p>
      <p>If you had an idea for a novel, you picked up a pen and started writing it.</p>
      <p>
        If you had an idea for a video game, you picked up a pen and started writing
        <em>about</em> it.
      </p>
      <p>These days I make games for a living. And do you know what excites me most about AI?</p>
      <p>Losing clients.</p>
      <p>“So, when do we get started on your game?”</p>
      <p>“Oh, I meant to tell you. I made it myself.”</p>
      <h2>Just One Game Before Bed</h2>
      <p>
        I can already hear you rattling off the names of all the game-making tools that were around
        long before ChatGPT. Folks, I know.
      </p>
      <p>
        It’s a hell of a lot easier to finish a game in RPG Maker than it is to finish
        <em>The Brothers Karamazov</em>.
      </p>
      <p>Writing it, I mean.</p>
      <p>
        But suppose you want to make exactly one game. By bedtime, say. Whether you want to
        <em>be</em> a game developer is something you’d just as soon decide in the morning.
      </p>
      <p>
        Take
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://dev.to/lkaliadin/fear-and-loathing-of-vibe-coding-i-made-a-game-for-my-daughter-and-it-hit-the-top-charts-on-31np"
          >Leonid Kaliadin</a
        >. His six-year-old daughter loved doing mazes on paper. One evening, when she flatly
        refused to go to bed, her dad got a little help from AI and put together a maze she could
        play in a browser. You steered a tiny penguin through it.
      </p>
      <p>She played for a bit and asked how it worked. Thrilled, Dad drew her a flowchart.</p>
      <p>“Dad, this looks like boogers.”</p>
      <p>She went to bed.</p>
      <p>So did he.</p>
      <p>At four in the morning.</p>
      <p>
        At the time, Leonid had ten years of experience in tech. In game development, he had
        precisely none. He eventually released <em>Adventure Mazes</em> on Google Play. What I love
        about this story is that on that very first evening, the game had already reached its entire
        target audience.
      </p>
      <p>And she loved it.</p>
      <h2>The Itch to Write</h2>
      <p>Of course, we’ve tried giving everyone a pen before.</p>
      <p>It caused quite a stir.</p>
      <p>
        On December 11, 1753,
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.johnsonessays.com/the-adventurer/no-115-the-itch-of-writing-universal/"
          >Samuel Johnson offered the readers of <em>The Adventurer</em> a small consolation</a
        >.
      </p>
      <blockquote>
        <p>
          Thus among us, writers will, perhaps, be multiplied, till no readers will be found, and
          then the ambition of writing must necessarily cease.
        </p>
      </blockquote>
      <p>
        Johnson was decent enough to admit that every generation had complained about this
        affliction. In his day, though, it had reached proportions quite unprecedented in human
        history.
      </p>
      <p>Sound familiar?</p>
      <p>
        In fairness to Johnson, writers really were breeding like rabbits. In 1766, a
        <a target="_blank" rel="noopener noreferrer" href="https://d-nb.info/986624268/34#page=26"
          >directory of German-language authors</a
        >
        listed just under 3,000 names. Forty years later it was up to 11,000.
      </p>
      <p>
        But the bit that stuck with me was Johnson’s suggestion that a man could do his country a
        great service by getting the shopkeeper back behind the counter and the farmer back out in
        the field.
      </p>
      <p>
        Well, in November 1785, a Scottish farmer was out in his field doing exactly what a farmer
        ought to be doing. Plowing. He turned up a mouse’s nest.
      </p>
      <p>
        And damned if he didn’t
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://blogs.baruch.cuny.edu/poemofthemonth/2011/11/17/to-a-mouse/"
          >write a poem about it</a
        >.
      </p>
      <p>
        The farmer was Robert Burns. A line in that poem would one day give John Steinbeck the title
        <em>Of Mice and Men</em>.
      </p>
      <p>And now I want to play Robert Burns’s farming sim.</p>
    </template>
    <template v-else>
      <p>
        Много лет назад, когда я работал библиотекарем в Москве, я доказывал коллегам, что рано или
        поздно видеоигры вытеснят книги. Ну, может, не все. Я про книги как искусство, развлечение и
        вот это вот всё.
      </p>
      <p>У книг, правда, было одно колоссальное преимущество.</p>
      <p>Если тебе в голову пришла идея романа, ты берёшь фломастер и начинаешь писать роман.</p>
      <p>
        Если тебе в голову пришла идея видеоигры, ты берёшь фломастер и начинаешь писать, как
        здорово было бы сделать такую видеоигру.
      </p>
      <p>
        С тех пор я и сам стал разработчиком игр. И знаете, что меня больше всего радует в
        нейросетях?
      </p>
      <p>Перспектива остаться без заказчиков.</p>
      <p>— Ну что, когда начнём делать вашу игру?</p>
      <p>— Ой, а я вам разве не сказал? Я уже сам сделал.</p>
      <h2>Ещё одну — и спать</h2>
      <p>
        Я уже слышу, как мне перечисляют все конструкторы игр, которые существовали задолго до
        появления ChatGPT. Ребят, я в курсе.
      </p>
      <p>Я и сам скорее осилю игру в RPG Maker, чем «Братьев Карамазовых».</p>
      <p>Написать, я имею в виду.</p>
      <p>А если мне приспичило сделать одну-единственную игру? Причём сегодня, перед сном.</p>
      <p>А кем я хочу стать, когда вырасту, я завтра решу.</p>
      <p>
        У
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://habr.com/ru/companies/ru_mts/articles/969874/"
          >Леонида Калядина</a
        >, например, шестилетняя дочка обожала проходить лабиринты на бумаге. Однажды вечером, когда
        она отказывалась идти спать, папа с помощью нейросети собрал ей в браузере лабиринт, по
        которому бегал пингвин.
      </p>
      <p>Дочка поиграла и спросила, как это работает. Папа на радостях нарисовал ей блок-схему.</p>
      <p>— Пап, ну это сопли какие-то.</p>
      <p>И пошла спать.</p>
      <p>Папа тоже.</p>
      <p>В четыре утра.</p>
      <p>
        К тому времени Леонид десять лет проработал в IT. Из них в геймдеве — ноль. Позже игра вышла
        в Google Play.
      </p>
      <p>
        Но мне в этой истории ужасно нравится, что уже в первый вечер у игры был стопроцентный охват
        целевой аудитории.
      </p>
      <p>И ей понравилось.</p>
      <h2>Всеобщий писательский зуд</h2>
      <p>Впрочем, мы уже однажды пробовали раздать всем по фломастеру.</p>
      <p>Ох и шуму тогда было!</p>
      <p>
        Ещё 11 декабря 1753 года английский писатель Сэмюэл Джонсон
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.johnsonessays.com/the-adventurer/no-115-the-itch-of-writing-universal/"
          >нашёл чем утешить</a
        >
        читателей журнала <em>The Adventurer</em>.
      </p>
      <blockquote>
        <p>
          Возможно, писатели будут множиться до тех пор, пока не останется ни одного читателя. Тогда
          страсть к писательству неизбежно угаснет.
        </p>
      </blockquote>
      <p>
        Джонсон честно признавал, что на эту напасть жаловалось каждое поколение. Но уж в его-то
        время, уверял он, масштабы были совершенно беспрецедентные.
      </p>
      <p>Знакомо, да?</p>
      <p>
        И ведь писатели действительно плодились с бешеной скоростью. В
        <a target="_blank" rel="noopener noreferrer" href="https://d-nb.info/986624268/34#page=26"
          >справочнике немецкоязычных авторов</a
        >
        в 1766 году было чуть меньше трёх тысяч имён. Через сорок лет — уже около одиннадцати тысяч.
      </p>
      <p>
        Но меня у Джонсона зацепило другое. Он шутил, что большую услугу стране оказал бы человек,
        который сумел бы вернуть торговца за прилавок, а фермера отправить обратно в поле.
      </p>
      <p>
        И вот в ноябре 1785 года один шотландский фермер, как и полагается добропорядочному фермеру,
        пахал землю.
      </p>
      <p>Разворотил плугом мышиное гнездо.</p>
      <p>
        И, зараза,
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://blogs.baruch.cuny.edu/poemofthemonth/2011/11/17/to-a-mouse/"
          >написал об этом стихотворение</a
        >.
      </p>
      <p>
        Фермера звали Роберт Бёрнс. Из строчки этого стихотворения Джон Стейнбек потом позаимствует
        название для своей повести «О мышах и людях».
      </p>
      <p>А я теперь хочу поиграть в симулятор фермы от Роберта Бёрнса.</p>
    </template>
    <MouseGame :language="language">
      <template #paper>
        <template v-if="language === 'en'">
          <h2>1% Plowed</h2>
          <p>
            Picture it. You spend the summer playing as a field mouse. You haul grain down into your
            burrow and build yourself a nest, one piece of straw at a time. It’s getting pretty cozy
            down there. You know that one bit of straw by the entrance that kept catching on your
            whiskers? You’ve finally dragged it off into the far corner.
          </p>
          <p>Come November, a plow undoes the whole summer’s work in two seconds flat.</p>
          <p>The camera pulls back. You’re driving the tractor.</p>
          <p>Up in the corner of the screen, it says “1% plowed.”</p>
          <p>
            You hold down W and finish the job. The tractor turns at the end of each row, leaving
            neat furrows in its wake. At last, the game has some good news for you.
          </p>
          <p><strong>“Congratulations! You’ve plowed the whole field!”</strong></p>
        </template>
        <template v-else>
          <h2>Вспахано 1%</h2>
          <p>
            Представьте. Всё лето вы играете за полевую мышь. Таскаете в нору зёрна, по соломинке
            обустраиваете гнездо. У вас там уже довольно уютно. Помните ту соломинку у входа, за
            которую вы вечно цеплялись усами? Так вот, вы её наконец-то утащили в дальний угол.
          </p>
          <p>В ноябре за две секунды всё это сносит плуг.</p>
          <p>Камера отъезжает. Вы сидите в тракторе.</p>
          <p>На экране загорается надпись «Вспахано 1%».</p>
          <p>
            Вы зажимаете W и спокойно допахиваете участок. Трактор разворачивается, за плугом
            ложатся ровные борозды. Наконец игра сообщает вам радостную новость.
          </p>
          <p><strong>«Поздравляем! Вы вспахали весь участок!»</strong></p>
        </template>
      </template>
      <template #default="{ played }">
        <template v-if="language === 'en'">
          <p>
            With a pen, I could put you in the driver’s seat. What I couldn’t do was let you drive.
          </p>
          <p v-if="played" class="played">And you just played that paragraph.</p>
          <h2>What About My Job?</h2>
          <p>“Hang on. A pen won’t write a word for you. AI will write half your game.”</p>
          <p>Yes. That’s pretty much what I had in mind.</p>
          <p>“So what are <em>you</em> going to do?”</p>
          <p>Let’s add one more line under that cheery little message.</p>
          <p><em>You’ve just destroyed someone’s home.</em></p>
          <p>There. I think we just ruined a perfectly good game in five words.</p>
          <p>I’ll be the guy who cuts that line.</p>
          <p>“I can do that myself.”</p>
          <p>See? I’ve lost a client already.</p>
          <p>
            If the only way I can keep my job is to make sure you can’t make your game without me,
            then to hell with my job.
          </p>
          <p>We keep trying to figure out how many people are going to lose their jobs to AI.</p>
          <p>
            <strong
              >Who’s counting the games we’ve already lost because the people who would’ve made them
              had to go to work?</strong
            >
          </p>
          <p>
            Most of those people were never going to hire me anyway. How much of your own money
            would you shell out to give some guy you’ve never met thirty seconds on a tractor?
          </p>
          <p>Every aspiring writer is entitled to a drawer full of terrible manuscripts.</p>
          <p>I think everyone else deserves a folder full of terrible games.</p>
          <p>
            I want people to be able to abandon a game halfway through. Make a gloriously stupid
            little game for a friend’s birthday. Spend an evening discovering that the brilliant
            idea they had over lunch was crap, and go to bed with a clear conscience.
          </p>
          <p>
            And every so often, look up and wonder how the hell it got to be four in the morning.
          </p>
          <p>
            Will we be up to our necks in cheap knockoffs, brain-dead simulators, and games where
            you spend two hours clicking on a potato to earn the privilege of clicking on two
            potatoes?
          </p>
          <p>Oh, absolutely.</p>
          <p>We’ve been lovingly handcrafting that crap for years.</p>
          <p>
            I’m betting that somewhere in that enormous slush pile we’ll find a couple hundred Hideo
            Kojimas we’d never have heard of otherwise.
          </p>
          <p>You know how I’ll know I won that argument back in Moscow?</p>
          <p>
            One evening, a friend of mine, a drink or two in, will lean over and make that most
            literary of confessions.
          </p>
          <p>“I’ve been working on a game, actually. I haven’t shown it to anyone yet.”</p>
          <p>That’s when I’ll know games are the new books.</p>
          <p>
            Which leaves the question of who’s going to wade through that whole glorious mess, pick
            out the good ones, and tell you what to play next.
          </p>
          <p>Come to think of it, I feel pretty good about my job prospects.</p>
          <p class="closing">I’m a librarian.</p>
        </template>
        <template v-else>
          <p>
            Написать «Вы за рулём трактора» я и фломастером мог. А вот дать вам порулить — тут у
            меня фломастер и кончался.
          </p>
          <div v-if="played" class="played">
            <p>Вообще-то здесь у меня был ещё один абзац.</p>
            <p>Вы в него только что сыграли.</p>
          </div>
          <h2>А как же моя работа?</h2>
          <p>
            — Слушай, ну фломастер-то сам за тебя ничего не напишет. А нейросеть возьмёт и напишет
            за тебя пол-игры.
          </p>
          <p>Да. Я, собственно, за этим к ней и пришёл.</p>
          <p>— А ты тогда что будешь делать?</p>
          <p>Давайте добавим под поздравлением ещё одну строчку.</p>
          <p><em>«Вы только что разрушили чей-то дом».</em></p>
          <p>Шесть слов. И мы с вами, по-моему, угробили вполне приличную игру.</p>
          <p>Вот эту строчку я и выкину.</p>
          <p>— Так я и сам могу её выкинуть.</p>
          <p>Ну вот. Одним заказчиком меньше.</p>
          <p>
            Если моя профессия держится на том, что без меня вам свою игру не сделать, то чёрт с
            ней, с моей профессией.
          </p>
          <p>Мы всё пытаемся подсчитать, сколько человек из-за нейросетей потеряют работу.</p>
          <p>
            <strong
              >А как подсчитать, сколько игр мы уже потеряли из-за того, что их авторы ходят на
              работу?</strong
            >
          </p>
          <p>
            Ведь большинство этих людей меня и так не наняли бы. Вы бы много денег выложили из
            собственного кармана, чтобы дать какому-то незнакомому мужику полминуты покататься на
            тракторе?
          </p>
          <p>Я хочу, чтобы люди могли делать игры в стол.</p>
          <p>Ну, в нашем случае — на рабочий стол.</p>
          <p>В папку «Новая папка (7)».</p>
          <p>
            Хочу, чтобы можно было бросить игру на полпути. Сочинить дурацкую игру на день рождения
            приятелю. Потратить вечер, выяснить, что идея была дрянь, и со спокойной душой пойти
            спать.
          </p>
          <p>А иногда, к собственному удивлению, обнаружить, что уже четыре утра.</p>
          <p>
            Завалят ли нас при этом дешёвыми клонами, одноклеточными симуляторами и инкременталками,
            в которых надо тыкать в картофелину, чтобы через два часа тебе разрешили тыкать в две?
          </p>
          <p>Ещё как.</p>
          <p>Мы эту хрень и до нейросетей годами клепали. Вручную. С любовью.</p>
          <p>
            Я всё-таки рассчитываю, что среди этих новых графоманов обнаружится пара сотен Кодзим, о
            которых мы бы с вами иначе никогда не узнали.
          </p>
          <p>А знаете, как я пойму, что выиграл тот давний спор в московской библиотеке?</p>
          <p>Будем мы как-нибудь сидеть у приятеля за рюмкой чая. И он вдруг понизит голос.</p>
          <p>— Слушай, я тут кое-что написал… Ты только не смейся.</p>
          <p>И протянет мне геймпад.</p>
          <p>Вот тогда я и пойму, что игры стали новыми книгами.</p>
          <p>
            Остаётся вопрос, кто из всей этой чудовищной кучи будет выискивать хорошие игры и
            советовать вам, во что поиграть.
          </p>
          <p>А вот тут я за своё трудоустройство совершенно спокоен.</p>
          <p class="closing">Я же библиотекарь.</p>
        </template>
      </template>
    </MouseGame>
  </BlogArticle>
</template>

<style scoped>
@media print {
  .played {
    display: none;
  }
}
</style>
