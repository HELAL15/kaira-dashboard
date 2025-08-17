// import { useEffect, useState } from 'react';
// import { Avatar, Badge, Dropdown, Empty, MenuProps } from 'antd';
// import { useTranslation } from 'react-i18next';
// import { IoIosNotificationsOutline } from 'react-icons/io';
// import { useNavigate } from 'react-router';
// // import Pusher from 'pusher-js';
// import { useQuery, useQueryClient } from '@tanstack/react-query';
// // import { getData } from '../../../helpers/utils';
// import { flushSync } from 'react-dom';
// import { getData } from '../../utils/helpers/SendRequestes';
// interface NotificationItem {
//   id?: string;
//   order_id?: string | number;
//   user_name: string;
//   is_seen: boolean;
//   message?: string;
//   user_email?: string;
// }
// const Notifications = () => {
//   const {
//     t,
//     i18n: { language }
//   } = useTranslation();
//   const navigate = useNavigate();
//   const [hasNewNotification, setHasNewNotification] = useState(false);
//   const [notifications, setNotifications] = useState<NotificationItem[]>([]);

//   const { data: notificationsApi } = useQuery({
//     queryKey: ['notifications', language],
//     queryFn: () => getData('/users/profile/notifications')
//   });
//   const queryClient = useQueryClient();

//   const revalidateNotifications = () => {
//     queryClient.invalidateQueries({ queryKey: ['notifications'] });
//   };
//   const handleShowNavigation = (url: string, orderId: string | number) => {
//     setNotifications((prev) =>
//       prev.map((notif) =>
//         notif.order_id === orderId ? { ...notif, is_seen: true } : notif
//       )
//     );
//     flushSync(() => {
//       revalidateNotifications();
//     });

//     navigate(url);
//   };
//   useEffect(() => {
//     setNotifications(notificationsApi?.data ?? []);
//   }, [notificationsApi]);
//   // useEffect(() => {
//   //   const pusher = new Pusher('cbd3294c4a22620bab57', {
//   //     cluster: 'eu',
//   //     wsPort: 443,
//   //   });

//   //   const channel = pusher.subscribe('notifications.1');

//   //   const handler = (data: {
//   //     message: string;
//   //     order_id: string;
//   //     user_email: string;
//   //     user_name: string;
//   //   }) => {
//   //     const newMessage: NotificationItem = {
//   //       user_email: data?.user_email,
//   //       order_id: data?.order_id,
//   //       user_name: data?.user_name,
//   //       is_seen: false,
//   //     };
//   //     setNotifications((prev: NotificationItem[]) => [newMessage, ...prev]);
//   //     const audio = new Audio('/notification.mp3');
//   //     audio.oncanplaythrough = () => {
//   //       audio.play().catch((error) => {
//   //         console.warn('Audio play failed:', error);
//   //       });
//   //     };
//   //     audio.onerror = () => {
//   //       console.error('Failed to load audio');
//   //     };
//   //     setHasNewNotification(true);
//   //     notification.open({
//   //       message: '📢 new notification',
//   //       description: t('newMessage'),
//   //       placement: 'bottomRight',
//   //     });
//   //   };

//   //   channel.bind('order.created', handler);

//   //   return () => {
//   //     channel.unbind('order.created', handler);
//   //     channel.unsubscribe();
//   //     pusher.disconnect();
//   //   };
//   // }, [t]);

//   const items: MenuProps['items'] =
//     notifications.length > 0
//       ? [
//           ...notifications.slice(0, 200).map((notif: NotificationItem) => ({
//             key: `${notif?.order_id}`,
//             label: (
//               <button
//                 onClick={() =>
//                   handleShowNavigation(
//                     `/dashboard/orders/${notif?.id}`,
//                     notif?.id as string
//                   )
//                 }
//                 className={`flex items-center gap-2 w-full ${
//                   notif?.read ? '' : 'bg-primary/20'
//                 } rounded-rounded px-3 py-2`}
//               >
//                 <Avatar />
//                 <div className="space-y-1 flex-grow text-start">
//                   <p className="space-y-2 *:block w-full">
//                     <span className="font-semibold text-base">
//                       {notif?.title}
//                     </span>
//                     <span className="text-gray-600">#{notif?.body}</span>
//                   </p>
//                 </div>
//               </button>
//             )
//           }))
//         ]
//       : [
//           {
//             key: 'empty',
//             label: (
//               <div className="text-center text-gray-400 p-2">
//                 <Empty />
//               </div>
//             )
//           }
//         ];

//   return (
//     <Dropdown
//       className="!bg-transparent hover:!bg-transparent cursor-pointer"
//       overlayClassName="dashboard notification"
//       menu={{ items }}
//       placement="bottomRight"
//       trigger={['click']}
//       getPopupContainer={(trigger) => trigger.parentElement || document.body}
//     >
//       <button
//         className="cursor-pointer  relative flex items-center justify-center"
//         onClick={() => setHasNewNotification(false)}
//       >
//         {hasNewNotification ? (
//           <Badge count={5} color="#17BDC8">
//             <IoIosNotificationsOutline className="text-2xl" />
//           </Badge>
//         ) : (
//           <IoIosNotificationsOutline className="text-2xl" />
//         )}
//       </button>
//     </Dropdown>
//   );
// };

// export default Notifications;

// // const Notifications = () => {
// //   return <div></div>;
// // };

// // export default Notifications;

'use client';

import { useEffect, useState } from 'react';
import {
  Avatar,
  Badge,
  Dropdown,
  Empty,
  type MenuProps,
  Pagination
} from 'antd';
import { useTranslation } from 'react-i18next';
import { IoIosNotificationsOutline } from 'react-icons/io';
import { useNavigate } from 'react-router';
// import Pusher from 'pusher-js';
import { useQuery, useQueryClient } from '@tanstack/react-query';
// import { getData } from '../../../helpers/utils';
import { flushSync } from 'react-dom';
import { getData } from '../../utils/helpers/SendRequestes';
import { FieldValues } from 'react-hook-form';

interface NotificationItem {
  id?: string;
  order_id?: string | number;
  user_name: string;
  is_seen: boolean;
  message?: string;
  user_email?: string;
  title?: string;
  body?: string;
  read?: boolean;
}

const Notifications = () => {
  const {
    t,
    i18n: { language }
  } = useTranslation();
  const navigate = useNavigate();
  const [hasNewNotification, setHasNewNotification] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10); // Number of notifications per page
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { data: notificationsApi } = useQuery({
    queryKey: ['notifications', language],
    queryFn: () => getData('/users/profile/notifications')
  });

  const queryClient = useQueryClient();

  const revalidateNotifications = () => {
    queryClient.invalidateQueries({ queryKey: ['notifications'] });
  };

  const handleShowNavigation = (url: string, orderId: string | number) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.order_id === orderId ? { ...notif, is_seen: true } : notif
      )
    );
    flushSync(() => {
      revalidateNotifications();
    });
    navigate(url);
  };

  useEffect(() => {
    setNotifications(notificationsApi?.data ?? []);
  }, [notificationsApi]);

  // Calculate pagination
  const totalNotifications = notifications.length;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedNotifications = notifications.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  function getNotificationRoute(notif: FieldValues): string {
    const type = notif?.routes?.type;
    const id = notif?.routes?.type_id;

    switch (type) {
      case 'consultation_closure_request_rejected':
        return `dashboard/customer-consultations/contract/${id}`;

      case 'service':
        return `dashboard/my-own-services/contract/${id}`;

      case 'serviceContract_closure_request_rejected':
        return `dashboard/my-own-services/contract/${id}`;

      case 'acceptOffer':
        return `dashboard/customer-consultations/contract/${id}`;

      case 'custom_consultation':
        return `dashboard/customer-consultations/contract/${id}`;

      case 'addOffer':
        return `dashboard/consultations/offered/${id}`;

      case 'requestClosure':
        return `dashboard/consultations/contract/${id}`;

      case 'serviceContract_declineResponseClosure':
        return `dashboard/my-own-services/contract/${id}`;

      default:
        return '';
    }
  }

  const items: MenuProps['items'] =
    notifications.length > 0
      ? [
          ...paginatedNotifications.map((notif: FieldValues) => ({
            key: `${notif?.order_id}`,
            label: (
              <button
                onClick={() =>
                  handleShowNavigation(
                    `${getNotificationRoute(notif)}`,
                    notif?.id as string
                  )
                }
                className={`flex items-center gap-2 w-full ${
                  notif?.read ? '' : 'bg-primary/20'
                } rounded-rounded px-3 py-2 hover:bg-gray-50 transition-colors`}
              >
                <Avatar src={notif?.user_image} />
                <div className="space-y-1 flex-grow text-start">
                  <p className="space-y-2 *:block w-full">
                    <span className="font-semibold text-base">
                      {notif?.title || notif?.user_name}
                    </span>
                    <span className="text-gray-600">
                      #{notif?.body || notif?.message}
                    </span>
                  </p>
                </div>
              </button>
            )
          })),
          // Add pagination as the last item
          ...(totalNotifications > pageSize
            ? [
                {
                  key: 'pagination',
                  label: (
                    <div
                      className="px-3 py-2 border-t border-gray-200"
                      onClick={(e) => e.stopPropagation()} // Prevent dropdown from closing
                    >
                      <Pagination
                        current={currentPage}
                        total={totalNotifications}
                        pageSize={pageSize}
                        onChange={(page) => {
                          handlePageChange(page);
                          // Don't close dropdown on pagination change
                        }}
                        size="small"
                        showSizeChanger={false}
                        showQuickJumper={false}
                        showTotal={(total, range) =>
                          `${range[0]}-${range[1]} of ${total} notifications`
                        }
                        className="text-center"
                      />
                    </div>
                  )
                }
              ]
            : [])
        ]
      : [
          {
            key: 'empty',
            label: (
              <div className="text-center text-gray-400 p-4">
                <Empty
                  description={t('No notifications')}
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
              </div>
            )
          }
        ];

  return (
    <Dropdown
      className="!bg-transparent hover:!bg-transparent cursor-pointer"
      overlayClassName="dashboard notification"
      menu={{
        items,
        style: { maxHeight: '400px', minWidth: '320px' }
      }}
      placement="bottomRight"
      trigger={['click']}
      open={dropdownOpen}
      onOpenChange={(open) => {
        setDropdownOpen(open);
        if (open) {
          setCurrentPage(1); // Reset to first page when opening
        }
      }}
      getPopupContainer={(trigger) => trigger.parentElement || document.body}
    >
      <button
        className="cursor-pointer relative flex items-center justify-center"
        onClick={() => {
          setHasNewNotification(false);
          setDropdownOpen(!dropdownOpen);
        }}
      >
        {hasNewNotification ? (
          <Badge
            count={notifications.filter((n) => !n.is_seen).length}
            color="#17BDC8"
          >
            <IoIosNotificationsOutline className="text-2xl" />
          </Badge>
        ) : (
          <IoIosNotificationsOutline className="text-2xl" />
        )}
      </button>
    </Dropdown>
  );
};

export default Notifications;
