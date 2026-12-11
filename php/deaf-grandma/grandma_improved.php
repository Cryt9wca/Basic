<?php

echo "ЧЕГО СКАЗАТЬ-ТО ХОТЕЛ, МИЛОК?!\n";
$lastYear = 0;
$count = 0;

while (true) {
    echo "> ";
    $line = fgets(STDIN);
    if ($line === false) {
        break;
    }

    $phrase = trim($line);

    if (preg_match('/^пока!$/iu', $phrase)) {
        $count++;
    } else {
        $count = 0;
    }

    if ($count == 3) {
        echo "ДО СВИДАНИЯ, МИЛЫЙ!\n";
        break;
    }

    if (substr($phrase, -1) == "!") {
        do {
            $year = rand(1930, 1950);
        } while ($year == $lastYear);

        $lastYear = $year;
        echo "НЕТ, НИ РАЗУ С $year ГОДА!\n";
    } else {
        echo "АСЬ?! ГОВОРИ ГРОМЧЕ, ВНУЧЕК!\n";
    }
}
