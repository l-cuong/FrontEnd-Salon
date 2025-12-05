import React, { useState } from 'react';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="faq-item">
            <button className="faq-question" onClick={() => setIsOpen(!isOpen)}>
                {question}
                <span className={`arrow ${isOpen ? 'open' : ''}`}>▼</span>
            </button>
            {isOpen && <div className="faq-answer">{answer}</div>}
        </div>
    );
};

const HelpSupport = () => {
    const faqs = [
        { question: '製品の返品方法について教えてください', answer: '返品については、購入後30日以内にサポートセンターまでご連絡ください。未使用品に限り対応可能です。' },
        { question: '注文のキャンセル方法を教えてください', answer: 'マイページの注文履歴からキャンセルが可能です。発送済みの場合はキャンセルできません。' },
        { question: '配送状況の確認方法を教えてください', answer: '発送完了メールに記載されている追跡番号を使用して、配送業者のサイトで確認できます。' },
        { question: 'アカウントの削除方法を教えてください', answer: '設定ページの「アカウント削除」から手続きを行ってください。一度削除すると復元できません。' },
        { question: 'ポイントの有効期限について教えてください', answer: 'ポイントの有効期限は最終利用日から1年間です。' },
    ];

    return (
        <div className="page-content">
            <header className="page-header">
                <h2>ヘルプとサポート</h2>
                <div className="header-actions">
                    <button className="icon-btn">🔔</button>
                    <button className="icon-btn">📥</button>
                </div>
            </header>

            <div className="content-container">
                <section className="faq-section">
                    <h3 className="section-title">よくある質問</h3>
                    <div className="faq-list">
                        {faqs.map((faq, index) => (
                            <FAQItem key={index} question={faq.question} answer={faq.answer} />
                        ))}
                    </div>
                </section>

                <section className="contact-section">
                    <h3 className="section-title">お問い合わせ</h3>

                    <div className="contact-card">
                        <div className="contact-icon">📧</div>
                        <div className="contact-info">
                            <h4>メールでのお問い合わせ</h4>
                            <p>24時間以内に返信いたします</p>
                        </div>
                        <div className="chevron">›</div>
                    </div>

                    <div className="contact-card">
                        <div className="contact-icon">📞</div>
                        <div className="contact-info">
                            <h4>電話サポート</h4>
                            <p>平日 9:00-18:00</p>
                        </div>
                        <div className="chevron">›</div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default HelpSupport;
