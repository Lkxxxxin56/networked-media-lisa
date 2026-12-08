// Each answer has scores for all eight periods. Character IDs match characters.js.
const questions = [
    {
        time: "Morning, your day begins.",
        question: "Where does the city pull you first?",
        options: [
            {
                label: "Watch a performance",
                scores: {
                    period1: { newland: 3, fievel: 1, jack: 2, sara: 1 },
                    period2: { tina: 1, annie: 3, steve: 1, peggy: 1 },
                    period3: { midge: 3, maria: 3, holly: 2, eloise: 1 },
                    period4: { jerry: 3, rachel: 2, carrie: 2, stuart: 1 },
                    period5: { blair: 2, alex: 3, giselle: 3, ted: 1 },
                    period6: { auggie: 1, peter: 2, miles: 3, max: 1 },
                    period7: { joe: 3, mabel: 2, nora: 2, lunella: 2 },
                    period8: { miguel: 1, leeloo: 2, fry: 2, bender: 1 }
                }
            },
            {
                label: "Learn something new",
                scores: {
                    period1: { newland: 3, fievel: 2, jack: 1, sara: 3 },
                    period2: { tina: 3, annie: 1, steve: 2, peggy: 3 },
                    period3: { midge: 1, maria: 1, holly: 1, eloise: 2 },
                    period4: { jerry: 2, rachel: 1, carrie: 2, stuart: 2 },
                    period5: { blair: 1, alex: 0, giselle: 1, ted: 3 },
                    period6: { auggie: 3, peter: 3, miles: 2, max: 0 },
                    period7: { joe: 2, mabel: 3, nora: 1, lunella: 3 },
                    period8: { miguel: 3, leeloo: 3, fry: 1, bender: 2 }
                }
            },
            {
                label: "Join a lively gathering",
                scores: {
                    period1: { newland: 2, fievel: 2, jack: 3, sara: 1 },
                    period2: { tina: 1, annie: 3, steve: 2, peggy: 2 },
                    period3: { midge: 3, maria: 2, holly: 3, eloise: 2 },
                    period4: { jerry: 2, rachel: 3, carrie: 3, stuart: 2 },
                    period5: { blair: 3, alex: 3, giselle: 2, ted: 2 },
                    period6: { auggie: 2, peter: 1, miles: 2, max: 2 },
                    period7: { joe: 2, mabel: 1, nora: 3, lunella: 2 },
                    period8: { miguel: 1, leeloo: 2, fry: 3, bender: 2 }
                }
            },
            {
                label: "Explore somewhere unfamiliar",
                scores: {
                    period1: { newland: 1, fievel: 3, jack: 3, sara: 2 },
                    period2: { tina: 3, annie: 2, steve: 2, peggy: 2 },
                    period3: { midge: 2, maria: 2, holly: 2, eloise: 3 },
                    period4: { jerry: 1, rachel: 2, carrie: 2, stuart: 3 },
                    period5: { blair: 1, alex: 2, giselle: 3, ted: 2 },
                    period6: { auggie: 2, peter: 2, miles: 3, max: 1 },
                    period7: { joe: 2, mabel: 3, nora: 3, lunella: 2 },
                    period8: { miguel: 2, leeloo: 3, fry: 3, bender: 2 }
                }
            }
        ]
    },
    {
        time: "Your afternoon is totally yours.",
        question: "Which moment would make your day worthwhile?",
        options: [
            {
                label: "Finish a painting or personal project",
                scores: {
                    period1: { newland: 2, fievel: 1, jack: 3, sara: 3 },
                    period2: { tina: 3, annie: 1, steve: 2, peggy: 3 },
                    period3: { midge: 3, maria: 1, holly: 1, eloise: 2 },
                    period4: { jerry: 1, rachel: 2, carrie: 3, stuart: 1 },
                    period5: { blair: 3, alex: 2, giselle: 1, ted: 2 },
                    period6: { auggie: 2, peter: 3, miles: 3, max: 1 },
                    period7: { joe: 3, mabel: 3, nora: 1, lunella: 3 },
                    period8: { miguel: 3, leeloo: 1, fry: 2, bender: 2 }
                }
            },
            {
                label: "Have a meaningful conversation",
                scores: {
                    period1: { newland: 2, fievel: 3, jack: 2, sara: 1 },
                    period2: { tina: 2, annie: 3, steve: 2, peggy: 2 },
                    period3: { midge: 2, maria: 3, holly: 2, eloise: 2 },
                    period4: { jerry: 2, rachel: 3, carrie: 2, stuart: 3 },
                    period5: { blair: 2, alex: 2, giselle: 3, ted: 3 },
                    period6: { auggie: 3, peter: 2, miles: 2, max: 3 },
                    period7: { joe: 2, mabel: 2, nora: 2, lunella: 2 },
                    period8: { miguel: 2, leeloo: 3, fry: 2, bender: 1 }
                }
            },
            {
                label: "Uncover something unexpected",
                scores: {
                    period1: { newland: 1, fievel: 3, jack: 2, sara: 3 },
                    period2: { tina: 3, annie: 3, steve: 1, peggy: 2 },
                    period3: { midge: 1, maria: 2, holly: 2, eloise: 3 },
                    period4: { jerry: 2, rachel: 1, carrie: 1, stuart: 3 },
                    period5: { blair: 1, alex: 2, giselle: 3, ted: 2 },
                    period6: { auggie: 1, peter: 2, miles: 3, max: 2 },
                    period7: { joe: 2, mabel: 2, nora: 3, lunella: 3 },
                    period8: { miguel: 2, leeloo: 3, fry: 1, bender: 3 }
                }
            },
            {
                label: "Carry groceries for a neighbor",
                scores: {
                    period1: { newland: 1, fievel: 3, jack: 3, sara: 3 },
                    period2: { tina: 3, annie: 2, steve: 3, peggy: 3 },
                    period3: { midge: 2, maria: 2, holly: 1, eloise: 2 },
                    period4: { jerry: 1, rachel: 2, carrie: 1, stuart: 3 },
                    period5: { blair: 1, alex: 1, giselle: 3, ted: 2 },
                    period6: { auggie: 2, peter: 2, miles: 3, max: 3 },
                    period7: { joe: 2, mabel: 1, nora: 2, lunella: 3 },
                    period8: { miguel: 2, leeloo: 2, fry: 1, bender: 2 }
                }
            }
        ]
    },
    {
        time: "Evening, a mysterious invitation. ",
        question: "You're invited to a party where you know no one. What's your first move?",
        options: [
            {
                label: "Greet the crowd confidently",
                scores: {
                    period1: { newland: 1, fievel: 3, jack: 2, sara: 1 },
                    period2: { tina: 1, annie: 3, steve: 1, peggy: 1 },
                    period3: { midge: 3, maria: 3, holly: 2, eloise: 2 },
                    period4: { jerry: 2, rachel: 3, carrie: 3, stuart: 1 },
                    period5: { blair: 3, alex: 3, giselle: 2, ted: 1 },
                    period6: { auggie: 1, peter: 2, miles: 1, max: 1 },
                    period7: { joe: 2, mabel: 1, nora: 2, lunella: 2 },
                    period8: { miguel: 1, leeloo: 2, fry: 3, bender: 3 }
                }
            },
            {
                label: "Chat with someone at the snack table",
                scores: {
                    period1: { newland: 2, fievel: 2, jack: 3, sara: 2 },
                    period2: { tina: 2, annie: 3, steve: 2, peggy: 2 },
                    period3: { midge: 2, maria: 3, holly: 2, eloise: 3 },
                    period4: { jerry: 2, rachel: 2, carrie: 3, stuart: 2 },
                    period5: { blair: 2, alex: 2, giselle: 3, ted: 3 },
                    period6: { auggie: 2, peter: 3, miles: 3, max: 2 },
                    period7: { joe: 2, mabel: 3, nora: 3, lunella: 2 },
                    period8: { miguel: 2, leeloo: 2, fry: 2, bender: 2 }
                }
            },
            {
                label: "Observe from near the window",
                scores: {
                    period1: { newland: 3, fievel: 1, jack: 3, sara: 3 },
                    period2: { tina: 3, annie: 1, steve: 2, peggy: 3 },
                    period3: { midge: 2, maria: 1, holly: 1, eloise: 2 },
                    period4: { jerry: 3, rachel: 2, carrie: 2, stuart: 1 },
                    period5: { blair: 2, alex: 1, giselle: 1, ted: 3 },
                    period6: { auggie: 3, peter: 1, miles: 2, max: 3 },
                    period7: { joe: 2, mabel: 3, nora: 1, lunella: 3 },
                    period8: { miguel: 3, leeloo: 1, fry: 2, bender: 3 }
                }
            },
            {
                label: "Wave to someone familiar",
                scores: {
                    period1: { newland: 2, fievel: 3, jack: 1, sara: 2 },
                    period2: { tina: 2, annie: 3, steve: 2, peggy: 2 },
                    period3: { midge: 2, maria: 2, holly: 2, eloise: 3 },
                    period4: { jerry: 1, rachel: 3, carrie: 2, stuart: 2 },
                    period5: { blair: 2, alex: 2, giselle: 3, ted: 2 },
                    period6: { auggie: 2, peter: 2, miles: 1, max: 3 },
                    period7: { joe: 3, mabel: 2, nora: 1, lunella: 2 },
                    period8: { miguel: 2, leeloo: 3, fry: 2, bender: 2 }
                }
            }
        ]
    },
    {
        time: "Night",
        question: "On your way home, a stranger drops a mysterious suitcase. What do you do?",
        options: [
            {
                label: "Pick it up and return it",
                scores: {
                    period1: { newland: 1, fievel: 3, jack: 3, sara: 3 },
                    period2: { tina: 3, annie: 2, steve: 3, peggy: 3 },
                    period3: { midge: 2, maria: 3, holly: 2, eloise: 2 },
                    period4: { jerry: 1, rachel: 1, carrie: 2, stuart: 3 },
                    period5: { blair: 1, alex: 2, giselle: 3, ted: 2 },
                    period6: { auggie: 3, peter: 3, miles: 3, max: 3 },
                    period7: { joe: 2, mabel: 2, nora: 3, lunella: 3 },
                    period8: { miguel: 2, leeloo: 3, fry: 2, bender: 1 }
                }
            },
            {
                label: "Examine the unusual clues",
                scores: {
                    period1: { newland: 2, fievel: 1, jack: 2, sara: 3 },
                    period2: { tina: 3, annie: 1, steve: 2, peggy: 3 },
                    period3: { midge: 2, maria: 2, holly: 1, eloise: 3 },
                    period4: { jerry: 3, rachel: 1, carrie: 2, stuart: 2 },
                    period5: { blair: 3, alex: 1, giselle: 2, ted: 3 },
                    period6: { auggie: 1, peter: 2, miles: 3, max: 2 },
                    period7: { joe: 1, mabel: 3, nora: 2, lunella: 3 },
                    period8: { miguel: 3, leeloo: 3, fry: 2, bender: 2 }
                }
            },
            {
                label: "Follow the stranger",
                scores: {
                    period1: { newland: 1, fievel: 3, jack: 2, sara: 1 },
                    period2: { tina: 2, annie: 3, steve: 2, peggy: 2 },
                    period3: { midge: 3, maria: 3, holly: 2, eloise: 3 },
                    period4: { jerry: 2, rachel: 2, carrie: 3, stuart: 3 },
                    period5: { blair: 2, alex: 3, giselle: 3, ted: 1 },
                    period6: { auggie: 2, peter: 1, miles: 2, max: 2 },
                    period7: { joe: 2, mabel: 1, nora: 2, lunella: 2 },
                    period8: { miguel: 2, leeloo: 3, fry: 3, bender: 3 }
                }
            },
            {
                label: "Watch from a distance",
                scores: {
                    period1: { newland: 3, fievel: 1, jack: 1, sara: 2 },
                    period2: { tina: 1, annie: 1, steve: 1, peggy: 2 },
                    period3: { midge: 1, maria: 1, holly: 2, eloise: 2 },
                    period4: { jerry: 2, rachel: 2, carrie: 1, stuart: 1 },
                    period5: { blair: 2, alex: 1, giselle: 1, ted: 3 },
                    period6: { auggie: 1, peter: 1, miles: 1, max: 2 },
                    period7: { joe: 1, mabel: 1, nora: 1, lunella: 1 },
                    period8: { miguel: 1, leeloo: 1, fry: 1, bender: 2 }
                }
            }
        ]
    },
    {
        time: "Midnight, just before you're going home...",
        question: "You stumble upon four unexpected invitations. Which one would you accept?",
        options: [
            {
                label: "An audition or chance to become famous",
                scores: {
                    period1: { newland: 1, fievel: 3, jack: 1, sara: 1 },
                    period2: { tina: 1, annie: 2, steve: 1, peggy: 1 },
                    period3: { midge: 3, maria: 2, holly: 1, eloise: 1 },
                    period4: { jerry: 1, rachel: 3, carrie: 2, stuart: 1 },
                    period5: { blair: 3, alex: 3, giselle: 1, ted: 1 },
                    period6: { auggie: 1, peter: 1, miles: 2, max: 1 },
                    period7: { joe: 3, mabel: 1, nora: 2, lunella: 1 },
                    period8: { miguel: 1, leeloo: 2, fry: 3, bender: 2 }
                }
            },
            {
                label: "An invitation to create something of your own",
                scores: {
                    period1: { newland: 2, fievel: 1, jack: 2, sara: 3 },
                    period2: { tina: 2, annie: 3, steve: 2, peggy: 2 },
                    period3: { midge: 2, maria: 2, holly: 2, eloise: 3 },
                    period4: { jerry: 1, rachel: 2, carrie: 2, stuart: 3 },
                    period5: { blair: 2, alex: 2, giselle: 3, ted: 3 },
                    period6: { auggie: 2, peter: 3, miles: 3, max: 2 },
                    period7: { joe: 2, mabel: 2, nora: 2, lunella: 3 },
                    period8: { miguel: 2, leeloo: 3, fry: 2, bender: 2 }
                }
            },
            {
                label: "A ticket to a mysterious destination",
                scores: {
                    period1: { newland: 1, fievel: 3, jack: 2, sara: 2 },
                    period2: { tina: 3, annie: 3, steve: 2, peggy: 2 },
                    period3: { midge: 1, maria: 2, holly: 3, eloise: 3 },
                    period4: { jerry: 1, rachel: 1, carrie: 1, stuart: 3 },
                    period5: { blair: 1, alex: 2, giselle: 3, ted: 2 },
                    period6: { auggie: 1, peter: 2, miles: 3, max: 3 },
                    period7: { joe: 1, mabel: 2, nora: 3, lunella: 3 },
                    period8: { miguel: 1, leeloo: 3, fry: 1, bender: 2 }
                }
            },
            {
                label: "An invitation to work with someone you admire",
                scores: {
                    period1: { newland: 2, fievel: 2, jack: 3, sara: 3 },
                    period2: { tina: 2, annie: 2, steve: 3, peggy: 3 },
                    period3: { midge: 2, maria: 3, holly: 2, eloise: 2 },
                    period4: { jerry: 2, rachel: 2, carrie: 3, stuart: 2 },
                    period5: { blair: 2, alex: 3, giselle: 2, ted: 3 },
                    period6: { auggie: 2, peter: 3, miles: 2, max: 2 },
                    period7: { joe: 2, mabel: 2, nora: 2, lunella: 3 },
                    period8: { miguel: 2, leeloo: 2, fry: 2, bender: 3 }
                }
            }
        ]
    }
];

module.exports = questions;
