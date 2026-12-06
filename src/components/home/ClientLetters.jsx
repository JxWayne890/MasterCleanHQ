import { clientLetters } from '../../data/clientLetters';

export default function ClientLetters({ full = false }) {
    return (
        <section className="mcc-letters" aria-labelledby="mcc-letters-title">
            <div className="mcc-letters-inner" data-motion-group>
                <div className="mcc-letters-head" data-motion="rise">
                    <p className="mcc-letters-kicker">From our clients</p>
                    <h2 id="mcc-letters-title">In their own words.</h2>
                    <p className="mcc-letters-note">Excerpts from letters of recommendation our clients wrote for us.</p>
                </div>
                <div className="mcc-letters-list">
                    {clientLetters.map((letter) => (
                        <figure key={letter.id} className="mcc-letter" data-motion="rise">
                            <blockquote>
                                <p>&ldquo;{letter.quote}&rdquo;</p>
                                {full && letter.more ? <p>&ldquo;{letter.more}&rdquo;</p> : null}
                            </blockquote>
                            <figcaption>
                                <strong>{letter.name}</strong>
                                <span>{letter.title}, {letter.organization}</span>
                                <span className="mcc-letter-date">Letter dated {letter.date}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
