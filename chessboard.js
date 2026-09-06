let custom_imp = "square";
let custom_board_imp = "my-example board"

let square_white = "white";
let square_black = "green";

let white = "fa-regular";
let black = "fa-solid";
let size = "fa-5x";

let king = "fa-chess-king";
let queen = "fa-chess-queen";
let rook = "fa-chess-rook";
let bishop = "fa-chess-bishop";
let knight = "fa-chess-knight";
let pawn = "fa-chess-pawn";

class chessBoard {

    constructor(el_id, moves_string = "g2-g3 e7-e5 g1-f3 b8-c6 f1-g2 f8-e7 e1-g1") {
        this.board_id = el_id;
        this.boardflip = false;

        make_chessboard(this.board_id);
        starting_position(this.board_id);


        this.positions = [];
        this.top_pos_num = 0;
        this.pos_num = 0;
        this.positions.push("+" + this.get_pos())
        this.dragged_piece = "";
        this.drag_start = "";
        this.moves_list = moves_string.split(" ");
        this.make_moves(this.moves_list);
        this.start();
    }

    start(){
        while(this.pos_num > 0){
            this.prev();
        }
    }

    end(){
        while(this.pos_num < this.top_pos_num){
            this.next();
        }
    }

    get_pos() {
        return get_position(this.board_id);
    }

    clear() {
        clear_board(this.board_id);
    }

    clear_reset() {
        clear_board(this.board_id);
        this.positions = [];
    }

    flip() {
        if (this.boardflip == false) {
            flipped_board(this.board_id);
            this.boardflip = true;

        }
        else {
            de_flipped_board(this.board_id);
            this.boardflip = false;
        }
    }


    prev() {
        if (this.pos_num > 0) {
            this.pos_num--;
            this.clear();
            this.pos_set(this.positions[this.pos_num]);
        }
    }

    next() {
        if (this.pos_num < this.top_pos_num) {
            this.pos_num++;
            this.clear();
            this.pos_set(this.positions[this.pos_num]);
        }
    }

    reset() {
        this.clear();
        starting_position(this.board_id);
    }


    move_force(starting_square, placing_square) {
        this.top_pos_num++;
        this.pos_num++;
        if (this.an_pas(starting_square, placing_square) != 0 && this.castle(starting_square, placing_square) != 0) {
            move_piece(this.board_id, starting_square, placing_square);
        }
        this.promote();
        this.positions.push(this.get_pos());
    }

    place(color, piece, toSquare) {
        place_piece(this.board_id, toSquare, color, piece);
    }

    pos_set(position_string) {
        set_position(this.board_id, position_string);
    }

    an_pas(moveFrom, moveTo) {
        return anPassant(this.board_id, moveFrom, moveTo);
    }

    promote() {
        promotion(this.board_id);
    }

    make_moves(moves = this.moves_list){
        for(let move of moves){
            let fromTo = string_to_moves(move);       // fromTo[0] - from | fromTo[1] = to
            this.move_force(fromTo[0], fromTo[1]);
        }
    }

    castle(from, to) { return castling(this.board_id, from, to); }

}

function string_to_moves(from_to)
{
    return from_to.split("-");
}

function get_position(el_id, castleRule_white = "00", castleRule_black = "00") {      // castleRule is "01" - long available | "11" - both available, etc..
    /* Returns position without '+' or '-' before it, (no indication of who's turn it is) */
    let white_pieces = `W${castleRule_white}:`;
    let black_pieces = `B${castleRule_black}:`;
    let square_id = '';
    let piece_class = '';


    for (let i = 1; i <= 8; i++) {
        for (let j = 1; j <= 8; j++) {
            square_id = `#${el_id}_${chess_de_enum(i)}${j} i`
            piece_class = $(square_id).attr("class") || "";
            if (piece_class.includes(white)) {
                white_pieces += " " + pieces_de_parser(piece_class, chess_de_enum(i) + j);
            }
            if (piece_class.includes(black)) {
                black_pieces += " " + pieces_de_parser(piece_class, chess_de_enum(i) + j);
            }
        }
    }
    return `${white_pieces} ${black_pieces}`;
}


function de_flipped_board(el_id, castle_white = "00", castle_black = "00") {

    let placements = get_position(el_id, castle_white, castle_black);

    let chessboard_html = `<div class="${custom_board_imp}">`;

    for (let i = 8; i >= 1; i--) {
        chessboard_html += `<div class="row">`

        for (let j = 1; j <= 8; j++) {
            let square_color = (j % 2 === i % 2) ? square_black : square_white;
            chessboard_html += `
            <div id = "${el_id}_${chess_de_enum(j)}${i}" class = "${custom_imp} ${square_color}">`;        // adding classes // Format : id =  "<el_id>_<j-to-letter><i>" class = "<custom_imp> $<square_color>"
            chessboard_html += `<i></i>                                                            
            </div>`;                           // closing square
        }
        chessboard_html += `</div>`;        // closing row
    }

    chessboard_html += `</div>`;            // closing board


    document.getElementById(el_id).innerHTML = chessboard_html;

    set_position(el_id, placements);
}

function flipped_board(el_id, castle_white = "00", castle_black = "00") {

    let placements = get_position(el_id, castle_white, castle_black);

    let chessboard_html = `<div class="${custom_board_imp}">`;

    for (let i = 1; i <= 8; i++) {
        chessboard_html += `<div class="row">`

        for (let j = 8; j >= 1; j--) {
            let square_color = (j % 2 === i % 2) ? square_black : square_white;
            chessboard_html += `
            <div id = "${el_id}_${chess_de_enum(j)}${i}" class = "${custom_imp} ${square_color}">`;        // adding classes // Format : id =  "<el_id>_<j-to-letter><i>" class = "<custom_imp> $<square_color>"
            chessboard_html += `<i></i>                                                            
            </div>`;                           // closing square
        }
        chessboard_html += `</div>`;        // closing row
    }

    chessboard_html += `</div>`;            // closing board


    document.getElementById(el_id).innerHTML = chessboard_html;

    set_position(el_id, placements);
}


function clear_board(el_id) {
    for (let i = 1; i <= 8; i++) {
        for (let j = 1; j <= 8; j++) {
            capture_piece(el_id, chess_de_enum(i) + j);
        }
    }
}

function set_position(el_id, position) {                 // position string starts with "W00: " for castled white, "B10: " for uncastled black ho can still castle short etc... ( right of castling rule )
    let in_white = position.indexOf(":");                                 // + or - determines who is on move
    let in_black = position.lastIndexOf(":");              // White is set first , then black : "-W00: Ka1 Qb1 B00: Kc1" is an example of a position with white king and queen and black king on the board
    // ':' is used instead of 'B' and 'W' since we would get to issues when placing a bishop (Bc1 - places pos_black on that index)
    let pos_white = position.slice(in_white + 1, in_black).trim().split(" ");
    let pos_black = position.slice(in_black + 1).trim().split(" ");

    for (let i of pos_white) {
        let temp = pieces_parser(i);
        place_piece(el_id, temp[1], white, temp[0]);
    }

    for (let i of pos_black) {
        let temp = pieces_parser(i);
        place_piece(el_id, temp[1], black, temp[0]);
    }
}


function pieces_parser(piece_ppos) {
    /* Takes values like "Ne4" and translates them to ["${knight}", "e4"] */
    switch (piece_ppos[0]) {
        case "K": return [king, piece_ppos[1] + piece_ppos[2]];
        case "Q": return [queen, piece_ppos[1] + piece_ppos[2]];
        case "N": return [knight, piece_ppos[1] + piece_ppos[2]];
        case "B": return [bishop, piece_ppos[1] + piece_ppos[2]];
        case "R": return [rook, piece_ppos[1] + piece_ppos[2]];
        case "P": return [pawn, piece_ppos[1] + piece_ppos[2]];
    }
    return ["", piece_ppos[1] + piece_ppos[2]];
}

function pieces_de_parser(piece_class, piece_square) {
    /* Takes values like ["${knight}", "e4"] and translates them to Ne4 */
    if (piece_class.includes(king)) {
        return `K${piece_square}`;
    }
    if (piece_class.includes(queen)) {
        return `Q${piece_square}`;
    }
    if (piece_class.includes(knight)) {
        return `N${piece_square}`;
    }
    if (piece_class.includes(bishop)) {
        return `B${piece_square}`;
    }
    if (piece_class.includes(rook)) {
        return `R${piece_square}`;
    }
    if (piece_class.includes(pawn)) {
        return `P${piece_square}`;
    }
}


function capture_piece(el_id, square) {                                 // el_id will widely be used to represent board id outside of the class method
    /* el_id - chessboard, 
    square - letter and number (example - "e4"), 
  */
    let square_id = `${el_id}_${square}`;
    $("#" + square_id + " i").removeClass();
}

function place_piece(el_id, square, color, piece) {
    /* el_id - chessboard, 
    square - letter and number (example - "e4"), 
    piece - piece (example - "pawn")
    color - color (example - "white")   */
    let square_id = `${el_id}_${square}`;
    $("#" + square_id + " i").addClass(`${color} ${piece} ${size}`);

}

function is_legal_move(piece_color = true, piece = true, starting_square = true, finishing_square = true) {
    return piece_color * piece * starting_square * finishing_square                  // function not implemented///////////////////////////////////////////////////////////////
}


function move_piece(el_id, starting_square, placing_square) {
    let fromId = `#${el_id}_${starting_square} i`;
    let toId = `#${el_id}_${placing_square} i`;
    let piece_class = $(fromId).attr("class");
    if (piece_class != "") {
        $(fromId).removeClass();
        $(toId).removeClass();
        $(toId).addClass(piece_class);
    }
}


function chess_de_enum(number) {
    /* Function returns a letter coresponding to number on chessboard
        a = 1, b = 2, c = 3 ... , h = 8 
        ) */
    switch (number) {
        case 1: return 'a'; case 2: return 'b'; case 3: return 'c'; case 4: return 'd';
        case 5: return 'e'; case 6: return 'f'; case 7: return 'g'; case 8: return 'h';
    }
}

function chess_enum(number) {
    /* Function returns a number coresponding to letter on chessboard
        a = 1, b = 2, c = 3 ... , h = 8 
        ) */
    switch (number) {
        case 'a': return 1; case 'b': return 2; case 'c': return 3; case 'd': return 4;
        case 'e': return 5; case 'f': return '6'; case 'g': return 7; case 'h': return 8;
    }
}

function make_chessboard(el_id) {
    let chessboard_html = `<div class="${custom_board_imp}">`;

    for (let i = 8; i >= 1; i--) {
        chessboard_html += `<div class="row">`

        for (let j = 1; j <= 8; j++) {
            let square_color = (j % 2 === i % 2) ? square_black : square_white;
            chessboard_html += `
            <div id = "${el_id}_${chess_de_enum(j)}${i}" class = "${custom_imp} ${square_color}">`;        // adding classes // Format : id =  "<el_id>_<j-to-letter><i>" class = "<custom_imp> $<square_color>"
            chessboard_html += `<i></i>                                                            
            </div>`;                           // closing square
        }
        chessboard_html += `</div>`;        // closing row
    }

    chessboard_html += `</div>`;            // closing board


    document.getElementById(el_id).innerHTML = chessboard_html;
}


function starting_position(el_id) {
    // Black pawns
    for (let j = 1; j <= 8; j++) {
        let square_id = `${el_id}_${chess_de_enum(j)}7`;
        $("#" + square_id + " i").addClass(`${black} ${pawn} ${size}`);
    }
    // White pawns 
    for (let j = 1; j <= 8; j++) {
        let square_id = `${el_id}_${chess_de_enum(j)}2`;
        $("#" + square_id + " i").addClass(`${white} ${pawn} ${size}`);
    }
    place_piece(el_id, "e1", white, king);
    place_piece(el_id, "d1", white, queen);
    place_piece(el_id, "a1", white, rook);
    place_piece(el_id, "h1", white, rook);
    place_piece(el_id, "g1", white, knight);
    place_piece(el_id, "b1", white, knight);
    place_piece(el_id, "c1", white, bishop);
    place_piece(el_id, "f1", white, bishop);

    place_piece(el_id, "e8", black, king);
    place_piece(el_id, "d8", black, queen);
    place_piece(el_id, "a8", black, rook);
    place_piece(el_id, "h8", black, rook);
    place_piece(el_id, "g8", black, knight);
    place_piece(el_id, "b8", black, knight);
    place_piece(el_id, "c8", black, bishop);
    place_piece(el_id, "f8", black, bishop);
}


function castling(el_id, moveFrom, moveTo) {   // el_id - board_id | piece class example - "fa-solid fa-chess-king fa-5x"

    let piece_class = $(`#${el_id}_${moveFrom} i`).attr("class") || "";


    if (piece_class.includes(king) && piece_class.includes(white) && moveFrom === "e1") {
        if (moveTo === "g1") {
            move_piece(el_id, moveFrom, moveTo);
            move_piece(el_id, "h1", "f1");
            return 0;
        }
        else if (moveTo === "c1") {
            move_piece(el_id, moveFrom, moveTo);
            move_piece(el_id, "a1", "d1");
            return 0;
        }
    }

    if (piece_class.includes(king) && piece_class.includes(black) && moveFrom === "e8") {
        if (moveTo === "g8") {
            move_piece(el_id, moveFrom, moveTo);
            move_piece(el_id, "h8", "f8");
            return 0;
        }
        else if (moveTo === "c8") {
            move_piece(el_id, moveFrom, moveTo);
            move_piece(el_id, "a8", "d8");
            return 0;
        }
    }

    return 1;
}

function anPassant(el_id, move_from, move_to) {
    let column1 = move_from[0];
    let row1 = parseInt(move_from.slice(1));

    let column2 = move_to[0];
    let row2 = parseInt(move_to.slice(1));


    let pwn_cls = $(`#${el_id}_${move_from} i`).attr("class") || "";

    let emp_sqr_cls = $(`#${el_id}_${move_to} i`).attr("class") || "";

    if (emp_sqr_cls != "")
        return 1;



    // White takes
    if (pwn_cls.includes(white) && pwn_cls.includes(pawn)) {
        let capPiece = `${column2}${row2 - 1}`;
        let cap_cls = $(`#${el_id}_${capPiece} i`).attr("class") || "";
        if (cap_cls.includes(black) && cap_cls.includes(pawn) && row2 == 6) {
            $(`#${el_id}_${capPiece} i`).removeClass();
            move_piece(el_id, move_from, move_to);
            return 0;
        }
    }

    // Black takes
    if (pwn_cls.includes(black) && pwn_cls.includes(pawn)) {
        let capPiece = `${column2}${row2 + 1}`;
        let cap_cls = $(`#${el_id}_${capPiece} i`).attr("class") || "";
        if (cap_cls.includes(white) && cap_cls.includes(pawn) && row2 == 3) {
            $(`#${el_id}_${capPiece} i`).removeClass();
            move_piece(el_id, move_from, move_to);
            return 0;
        }
    }

    return 1;
}

function promotion(el_id) {
    let square_check = "";
    for (let i = 1; i <= 8; i++) {
        square_check = $(`#${el_id}_${chess_de_enum(i)}8 i`).attr("class") || "";
        if (square_check.includes(white) && square_check.includes(pawn)) {
            $(`#${el_id}_${chess_de_enum(i)}8 i`).removeClass();
            $(`#${el_id}_${chess_de_enum(i)}8 i`).addClass(`${white} ${queen} ${size}`);
        }
    }

    for (let i = 1; i <= 8; i++) {
        square_check = $(`#${el_id}_${chess_de_enum(i)}1 i`).attr("class") || "";
        if (square_check.includes(black) && square_check.includes(pawn)) {
            $(`#${el_id}_${chess_de_enum(i)}1 i`).removeClass();
            $(`#${el_id}_${chess_de_enum(i)}1 i`).addClass(`${black} ${queen} ${size}`);
        }
    }
}

