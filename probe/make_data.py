"""Builds the probe dataset: short doc comments in pairs.

Each family is one kind of phrase that allows two readings (for example "valid
until its expiry date": is the expiry day itself included?). For each family
there are five variants with different nouns and numbers. Every variant gives:

  ambiguous: the core sentence + two neutral sentences that do not settle it
  precise:   the core sentence + a sentence that settles it (reading A or B)
             + the same neutral sentence as its ambiguous twin

Both versions have three sentences of similar length, so neither the number of
sentences nor the length gives the label away. Neutral and settling sentences are written per family, so a model
evaluated on a family it has never seen cannot rely on words seen elsewhere.

Output: probe/data/comments.jsonl, one JSON object per comment.
"""
import json
import os

F = []  # families


def fam(id, sig, core, clar_a, clar_b, fills, fillers):
    assert len(fills) == 5 and len(fillers) == 5
    F.append(dict(id=id, sig=sig, core=core, clar_a=clar_a, clar_b=clar_b, fills=fills, fillers=fillers))


fam("until", "export function isValid(expires: string, now: string): boolean",
    "A {thing} is valid until its {date}.",
    "It is still valid on the {date} itself.",
    "On the {date} itself it is no longer valid.",
    [dict(thing="coupon", date="expiry date"), dict(thing="voucher", date="end date"),
     dict(thing="gift card", date="expiry date"), dict(thing="promo code", date="last day"),
     dict(thing="free-delivery pass", date="end date")],
    ["The check runs when the customer opens the cart.", "It is called before the payment step.",
     "The result is shown next to each {thing} in the wallet.", "Dates are in the restaurant's local time.",
     "Called once for every {thing} the customer holds."])

fam("touch", "export function mergeBlocks(blocks: [number, number][]): [number, number][]",
    "Merges {blocks} that overlap or touch.",
    "Two {blocks} touch when one starts exactly where the other ends.",
    "Two {blocks} touch when one starts one hour after the other ends.",
    [dict(blocks="delivery time blocks"), dict(blocks="courier shifts"), dict(blocks="kitchen opening periods"),
     dict(blocks="booking slots"), dict(blocks="driver breaks")],
    ["Each item is [start, end] in whole hours.", "The result is sorted by start.",
     "An empty list gives an empty list.", "The planner screen calls this after every edit.",
     "Input order does not matter."])

fam("split", "export function splitBill(total: number, people: number): number[]",
    "Splits a bill of {total} toman evenly between {people} friends, in whole toman.",
    "When the total does not divide exactly, the first friends in the list pay the extra toman.",
    "When the total does not divide exactly, the last friends in the list pay the extra toman.",
    [dict(total="total", people="people"), dict(total="sum", people="n"), dict(total="amount", people="count"),
     dict(total="price", people="guests"), dict(total="cost", people="members")],
    ["The amounts are returned in the order of the friends.", "The amounts always add up to the total.",
     "This runs when the group checkout button is pressed.", "Each friend sees their share on their own phone.",
     "Friends are listed in the order they joined the group."])

fam("page", "export function pageOf<T>(items: T[], page: number, size: number): T[]",
    "Returns page {page} of the {items}, with {size} items per page.",
    "Pages are numbered from 1, so page 1 is the first page.",
    "Pages are numbered from 0, so page 0 is the first page.",
    [dict(page="number page", items="search results", size="size"), dict(page="p", items="menu items", size="n"),
     dict(page="number page", items="past orders", size="size"), dict(page="p", items="reviews", size="perPage"),
     dict(page="number page", items="restaurants", size="limit")],
    ["The last page may be shorter.", "The list is not changed.", "Used by the scrolling list on the home screen.",
     "Items keep their original order.", "A page past the end gives an empty list."])

fam("case", "export function matches(name: string, query: string): boolean",
    "Returns true if the {name} matches the search text.",
    "Upper and lower case are treated as the same.",
    "Upper and lower case must be the same to match.",
    [dict(name="restaurant name"), dict(name="dish name"), dict(name="street name"),
     dict(name="category name"), dict(name="brand name")],
    ["It is called for every item while the customer types.", "Spaces at both ends of the query are removed first.",
     "An empty query matches everything.", "The search box on the home page uses it.",
     "Results are shown as the customer types."])

fam("top", "export function topRated(list: Item[], n: number): Item[]",
    "Returns the top {n} {things} by rating.",
    "When ratings tie at the cut, all tied {things} are returned, even if that is more than {n}.",
    "Exactly {n} {things} are returned; ties are broken by name.",
    [dict(n="n", things="restaurants"), dict(n="k", things="dishes"), dict(n="n", things="couriers"),
     dict(n="count", things="bakeries"), dict(n="n", things="cafes")],
    ["Ratings are between 1 and 5.", "The list given as input is not changed.", "Shown on the home page carousel.",
     "Higher ratings come first.", "Items without a rating are skipped."])

fam("recent", "export function recentOrders(orders: Order[], now: string): Order[]",
    "Returns the {orders} from the last week.",
    "The last week means the 7 days counted back from now.",
    "The last week means since Saturday of the current week.",
    [dict(orders="orders"), dict(orders="customer's orders"), dict(orders="cancelled orders"),
     dict(orders="reviews"), dict(orders="refunds")],
    ["Newest items come first.", "The input list is not changed.", "The profile page shows the result.",
     "Times are in Tehran time.", "Each item has a placedAt timestamp."])

fam("prep", "export function prepMinutes(seconds: number): number",
    "Converts the kitchen's {time} in seconds into whole minutes.",
    "Any part of a minute counts as a full minute.",
    "The value is rounded to the nearest minute.",
    [dict(time="preparation time"), dict(time="cooking time"), dict(time="packing time"),
     dict(time="waiting time"), dict(time="baking time")],
    ["The value is shown on the order tracking screen.", "Seconds are never negative.",
     "The kitchen tablet sends the value every minute.", "Used for the estimate shown to the customer.",
     "The result is a whole number."])

fam("open", "export function isOpen(open: string, close: string, t: string): boolean",
    "Returns true if the {place} is open at time t, given its opening and closing times.",
    "At the closing time itself the {place} still counts as open.",
    "At the closing time itself the {place} already counts as closed.",
    [dict(place="restaurant"), dict(place="bakery"), dict(place="pharmacy"), dict(place="shop"),
     dict(place="kitchen")],
    ["Times are written as HH:MM.", "Opening is always before closing on the same day.",
     "The menu page greys out closed places.", "Called every minute while the app is open.",
     "Times are local to the {place}."])

fam("coupon", "export function payAfterCoupon(items: number, fee: number, percent: number): number",
    "Applies the coupon discount of {percent} percent to the order total.",
    "The discount applies to the items only; the delivery fee is added after it.",
    "The discount applies to the items and the delivery fee together.",
    [dict(percent="percent"), dict(percent="p"), dict(percent="rate"), dict(percent="off"), dict(percent="discount")],
    ["Amounts are in whole toman.", "The result is what the customer pays.", "Shown on the checkout page.",
     "The percent is between 0 and 100.", "The bank page receives the result."])

fam("sort", "export function sortByPrice(dishes: Dish[]): Dish[]",
    "Sorts the {dishes} by price.",
    "The cheapest comes first.",
    "The most expensive comes first.",
    [dict(dishes="dishes"), dict(dishes="menu items"), dict(dishes="drinks"), dict(dishes="desserts"),
     dict(dishes="combo meals")],
    ["A new list is returned.", "Prices are in toman.", "Called when the customer taps the sort button.",
     "The menu page shows the result.", "Each item has a price field."])

fam("initials", "export function initials(name: string): string",
    "Returns the initials of the {who}'s name.",
    "It takes the first letter of every word in the name.",
    "It takes only the first letters of the first and last words of the name.",
    [dict(who="customer"), dict(who="courier"), dict(who="chef"), dict(who="restaurant owner"),
     dict(who="support agent")],
    ["The result is shown in the round avatar.", "Letters are returned in capitals.",
     "Used when the person has no profile photo.", "Names are written in Latin letters.",
     "The chat screen shows the result."])

fam("spaces", "export function cleanAddress(s: string): string",
    "Removes extra spaces from the {address}.",
    "Only spaces at the start and the end are removed.",
    "Spaces at both ends are removed, and runs of spaces inside become one space.",
    [dict(address="delivery address"), dict(address="street name"), dict(address="building name"),
     dict(address="note to the courier"), dict(address="postal address")],
    ["It runs before the address is saved.", "The courier app shows the result.", "Other characters are not changed.",
     "Called when the customer leaves the address field.", "The input is a single line."])

fam("over", "export function deliveryFee(total: number): number",
    "Delivery is free for orders over {limit} toman.",
    "An order of exactly {limit} toman also gets free delivery.",
    "An order of exactly {limit} toman still pays the delivery fee.",
    [dict(limit="500,000"), dict(limit="300,000"), dict(limit="1,000,000"), dict(limit="750,000"),
     dict(limit="400,000")],
    ["Otherwise the fee is 30,000 toman.", "The total is in whole toman.", "Shown on the cart page.",
     "The fee is added at checkout.", "The limit is the same in every city."])

fam("within", "export function canCancel(placedAt: string, now: string): boolean",
    "An order can be cancelled within {m} minutes of being placed.",
    "At exactly {m} minutes it can still be cancelled.",
    "At exactly {m} minutes it can no longer be cancelled.",
    [dict(m="5"), dict(m="10"), dict(m="3"), dict(m="15"), dict(m="2")],
    ["Times are ISO strings.", "The cancel button is hidden when this is false.", "The restaurant is told at once.",
     "The clock is the server's clock.", "Paid orders are refunded in full."])

fam("between", "export function ordersBetween(orders: Order[], from: string, to: string): Order[]",
    "Returns the {orders} placed between two dates.",
    "Both dates are included.",
    "The start date is included and the end date is not.",
    [dict(orders="orders"), dict(orders="refunds"), dict(orders="reviews"), dict(orders="payments"),
     dict(orders="complaints")],
    ["Dates are written as YYYY-MM-DD.", "The input list is not changed.", "The monthly report uses this.",
     "Results keep the input order.", "Each item has a date field."])

fam("upto", "export function canAdd(count: number): boolean",
    "A customer can add up to {n} {things} to one order.",
    "Exactly {n} {things} are allowed.",
    "The number of {things} must stay below {n}.",
    [dict(n="10", things="items"), dict(n="5", things="drinks"), dict(n="20", things="items"),
     dict(n="3", things="desserts"), dict(n="8", things="side dishes")],
    ["The add button is disabled when this is false.", "Count is the number already in the cart.",
     "The limit is the same for every restaurant.", "Called each time the plus button is pressed.",
     "The cart page shows a message when the limit is hit."])

fam("avg", "export function averageRating(stars: number[]): number",
    "Returns the average {what} rating, rounded.",
    "It is rounded to one decimal place.",
    "It is rounded to a whole number of stars.",
    [dict(what="restaurant"), dict(what="dish"), dict(what="courier"), dict(what="delivery"), dict(what="app")],
    ["Each rating is from 1 to 5.", "An empty list gives 0.", "Shown under the name on the menu page.",
     "Ratings older than a year are not passed in.", "The value is cached for an hour."])

fam("weekend", "export function price(base: number, day: string): number",
    "Applies the weekend price to {things} on the weekend.",
    "The weekend means Thursday and Friday.",
    "The weekend means Saturday and Sunday.",
    [dict(things="all dishes"), dict(things="delivery"), dict(things="drinks"), dict(things="breakfast items"),
     dict(things="family meals")],
    ["The weekend price is 10 percent higher.", "Day is the English name of the day.", "Shown on the menu page.",
     "Prices are in toman.", "The rule is the same in every city."])

fam("next", "export function nextSlot(slots: string[], t: string): string",
    "Returns the next {slot} after time t.",
    "A {slot} that starts exactly at t counts as the next one.",
    "Only a {slot} that starts later than t counts.",
    [dict(slot="delivery slot"), dict(slot="pickup slot"), dict(slot="courier departure"), dict(slot="baking batch"),
     dict(slot="table booking")],
    ["Slots are sorted and written as HH:MM.", "If none is left, it returns an empty string.",
     "Shown on the checkout page.", "Called when the customer picks a time.", "Times are local."])

fam("points", "export function points(spent: number): number",
    "Gives one loyalty point for every {step} toman spent.",
    "Partial steps do not count: {half} toman gives 2 points.",
    "The result is rounded to the nearest point: {half} toman gives 3 points.",
    [dict(step="10,000", half="25,000"), dict(step="20,000", half="50,000"), dict(step="5,000", half="12,500"),
     dict(step="50,000", half="125,000"), dict(step="100,000", half="250,000")],
    ["Points are added after delivery.", "Spent is in whole toman.", "Shown in the wallet.",
     "Cancelled orders give no points.", "The same rule applies to every restaurant."])

fam("first", "export function firstOrderDiscount(ordersBefore: number): number",
    "Gives a discount on the customer's first {n} orders.",
    "The orders are counted from the customer's first order ever.",
    "The orders are counted from the start of the current month.",
    [dict(n="3"), dict(n="2"), dict(n="5"), dict(n="4"), dict(n="10")],
    ["The discount is 20 percent.", "Shown at checkout.", "Only paid orders are counted.",
     "Called once per order.", "Returns the discount in percent."])

fam("near", "export function nearby(restaurants: Place[], here: Point): Place[]",
    "Returns the {places} near the customer, within {km} km.",
    "The distance is measured in a straight line.",
    "The distance is measured along the roads.",
    [dict(places="restaurants", km="3"), dict(places="bakeries", km="2"), dict(places="pharmacies", km="5"),
     dict(places="cafes", km="1"), dict(places="shops", km="4")],
    ["Closest places come first.", "The map screen shows the result.", "Positions are latitude and longitude.",
     "Called when the customer moves the map.", "Closed places are included."])

fam("daily", "export function dailyTotal(orders: Order[], day: string): number",
    "Returns the total sales of the {who} for one day.",
    "A day runs from midnight to midnight.",
    "A day runs from 6 a.m. to 6 a.m. the next morning, as the restaurant's shift does.",
    [dict(who="restaurant"), dict(who="kitchen"), dict(who="branch"), dict(who="bakery"), dict(who="shop")],
    ["Amounts are in toman.", "Cancelled orders are not counted.", "The owner's dashboard shows the result.",
     "Day is written as YYYY-MM-DD.", "Times are in Tehran time."])


def comment(lines, sig):
    body = "\n".join(" * " + l for l in lines)
    return f"/**\n{body}\n */\n{sig}"


def build():
    rows = []
    for f in F:
        for i, fill in enumerate(f["fills"]):
            core = f["core"].format(**fill)
            shared = f["fillers"][i].format(**fill)
            reading = "A" if i % 2 == 0 else "B"
            clar = (f["clar_a"] if reading == "A" else f["clar_b"]).format(**fill)
            # the ambiguous version gets a second neutral sentence in place of the
            # settling one, picked to be as long as possible like it
            others = [f["fillers"][k].format(**fill) for k in range(5) if k != i]
            pad = min(others, key=lambda t: abs(len(t.split()) - len(clar.split())))
            for label, lines in (("ambiguous", [core, pad, shared]), ("precise", [core, clar, shared])):
                rows.append(dict(id=f"{f['id']}-{i}-{label}", family=f["id"], variant=i, label=label,
                                 reading=reading if label == "precise" else None,
                                 comment=" ".join(lines), snippet=comment(lines, f["sig"])))
    return rows


if __name__ == "__main__":
    rows = build()
    os.makedirs(os.path.join(os.path.dirname(__file__), "data"), exist_ok=True)
    out = os.path.join(os.path.dirname(__file__), "data", "comments.jsonl")
    with open(out, "w") as fh:
        for r in rows:
            fh.write(json.dumps(r) + "\n")
    print(f"{len(F)} families, {len(rows)} comments -> {out}")
